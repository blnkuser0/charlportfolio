import { buildSystemPrompt, fallbackAnswer } from '../../../lib/chat/knowledge';

export const dynamic = 'force-dynamic';

/*
  Free-tier models, tried in order. If one is overloaded (503), rate-limited (429),
  or errors, the next one is tried before falling back to built-in answers.
  Override with GEMINI_MODEL, e.g. "gemini-3.8-flash,gemini-3.5-flash-lite".
*/
const MODELS = (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite,gemini-3.8-flash,gemini-3.1-flash-lite')
  .split(',')
  .map((m) => m.trim())
  .filter(Boolean);
const endpoint = (model) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`;

const MAX_MESSAGES = 12; // conversation turns sent to the model
const MAX_CHARS = 1000; // per message
const RATE_LIMIT = 20; // requests per visitor...
const RATE_WINDOW_MS = 10 * 60 * 1000; // ...per 10 minutes

/* Best-effort, per-server-instance limiter to protect the free Gemini quota */
const hits = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  if (hits.size > 1000) {
    for (const [key, entry] of hits) if (now - entry.start > RATE_WINDOW_MS) hits.delete(key);
  }
  const entry = hits.get(ip);
  if (!entry || now - entry.start > RATE_WINDOW_MS) {
    hits.set(ip, { start: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

function cleanMessages(body) {
  const list = Array.isArray(body?.messages) ? body.messages : [];
  const cleaned = list
    .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }));
  // Gemini expects the conversation to open with a user turn
  while (cleaned.length && cleaned[0].role !== 'user') cleaned.shift();
  return cleaned;
}

function textResponse(text, source, status = 200) {
  return new Response(text, {
    status,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Chat-Source': source,
    },
  });
}

/* Re-emit only the answer text from Gemini's server-sent events */
function toTextStream(upstream, question) {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const reader = upstream.body.getReader();

  return new ReadableStream({
    async start(controller) {
      let buffer = '';
      let sent = false;

      const handleLine = (line) => {
        if (!line.startsWith('data:')) return;
        const payload = line.slice(5).trim();
        if (!payload) return;
        try {
          const chunk = JSON.parse(payload);
          for (const part of chunk.candidates?.[0]?.content?.parts ?? []) {
            if (part.text && !part.thought) {
              controller.enqueue(encoder.encode(part.text));
              sent = true;
            }
          }
        } catch {
          // ignore malformed or partial events
        }
      };

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split(/\r?\n/);
          buffer = lines.pop();
          lines.forEach(handleLine);
        }
        handleLine(buffer);
      } catch (err) {
        console.error('[chat] Gemini stream interrupted:', err);
      }

      if (!sent) controller.enqueue(encoder.encode(fallbackAnswer(question)));
      controller.close();
    },
    cancel() {
      reader.cancel();
    },
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return textResponse('Invalid request.', 'error', 400);
  }

  const messages = cleanMessages(body);
  const question = messages.at(-1);
  if (!question || question.role !== 'user') {
    return textResponse('Please send a question.', 'error', 400);
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if (isRateLimited(ip)) {
    return textResponse(
      "You're sending messages a little too quickly. Please wait a few minutes and try again.",
      'rate-limit',
      429,
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return textResponse(fallbackAnswer(question.content), 'fallback');

  const systemPrompt = buildSystemPrompt();
  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  for (const model of MODELS) {
    let upstream;
    try {
      upstream = await fetch(endpoint(model), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            maxOutputTokens: 2048,
            // thinkingLevel is only accepted by Gemini 3 and later
            ...(model.startsWith('gemini-2') ? {} : { thinkingConfig: { thinkingLevel: 'LOW' } }),
          },
        }),
        signal: AbortSignal.timeout(25000),
      });
    } catch (err) {
      console.error(`[chat] ${model} request failed:`, err.message);
      continue;
    }

    if (upstream.ok && upstream.body) {
      return new Response(toTextStream(upstream, question.content), {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-store',
          'X-Chat-Source': `gemini:${model}`,
        },
      });
    }

    const detail = await upstream.text().catch(() => '');
    console.error(`[chat] ${model} returned ${upstream.status}:`, detail.slice(0, 300));
    // A bad key won't work on any model, so stop early
    if (upstream.status === 401 || upstream.status === 403) break;
  }

  return textResponse(fallbackAnswer(question.content), 'fallback');
}
