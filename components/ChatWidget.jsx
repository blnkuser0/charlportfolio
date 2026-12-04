'use client';
import { Fragment, useEffect, useId, useRef, useState } from 'react';
import profile from '../data/profile';

const BOT = `${profile.shortName.toLowerCase()}-bot`;
const QUICK = [
  { cmd: 'projects', question: 'What projects has Charl built?' },
  { cmd: 'stack', question: 'What technologies does Charl use?' },
  { cmd: 'experience', question: "What's Charl's work experience?" },
  { cmd: 'contact', question: 'How can I contact Charl?' },
];
const ERROR_TEXT = `Something went wrong on my end. You can still reach ${profile.shortName} at ${profile.email}.`;

/* ---- Minimal, safe formatting for replies: paragraphs, "- " lists, **bold**, links ---- */
const INLINE = /(\[[^\]]+\]\((?:https?:\/\/|mailto:)[^\s)]+\)|\*\*[^*]+\*\*|https?:\/\/[^\s<]+|[\w.+-]+@[\w-]+\.[\w.-]+\w)/g;
const BULLET = /^\s*[-*•]\s+/;

function renderInline(text) {
  return text.split(INLINE).map((piece, i) => {
    if (i % 2 === 0) return piece;
    if (piece.startsWith('**')) return <strong key={i}>{piece.slice(2, -2)}</strong>;

    let label = piece;
    let href = piece;
    let trailing = '';
    const md = piece.match(/^\[([^\]]+)\]\((.+)\)$/);
    if (md) {
      [, label, href] = md;
    } else if (piece.includes('@') && !piece.startsWith('http')) {
      href = `mailto:${piece}`;
    } else {
      const cut = piece.match(/[.,;:!?)]+$/);
      if (cut) {
        trailing = cut[0];
        label = href = piece.slice(0, -trailing.length);
      }
    }
    const external = href.startsWith('http');
    return (
      <Fragment key={i}>
        <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {label}
        </a>
        {trailing}
      </Fragment>
    );
  });
}

/* Group lines into paragraphs and bullet lists; blank lines end a paragraph */
function FormattedText({ text }) {
  const blocks = [];
  for (const raw of text.trim().split('\n')) {
    const line = raw.trim();
    const last = blocks.at(-1);
    if (!line) {
      blocks.push(null);
    } else if (BULLET.test(line)) {
      const item = line.replace(BULLET, '');
      if (last?.type === 'ul') last.lines.push(item);
      else blocks.push({ type: 'ul', lines: [item] });
    } else if (last?.type === 'p') {
      last.lines.push(line.replace(/^#+\s*/, ''));
    } else {
      blocks.push({ type: 'p', lines: [line.replace(/^#+\s*/, '')] });
    }
  }

  return blocks.filter(Boolean).map((block, b) =>
    block.type === 'ul' ? (
      <ul key={b}>
        {block.lines.map((l, i) => (
          <li key={i}>{renderInline(l)}</li>
        ))}
      </ul>
    ) : (
      <p key={b}>
        {block.lines.map((l, i) => (
          <Fragment key={i}>
            {i > 0 && <br />}
            {renderInline(l)}
          </Fragment>
        ))}
      </p>
    ),
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const [shortcut, setShortcut] = useState('Ctrl K');
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const titleId = useId();

  /* Show ⌘K on Apple devices */
  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) setShortcut('⌘ K');
  }, []);

  /* Ctrl/⌘+K toggles; other components can open it with an "open-chat" event */
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    document.addEventListener('keydown', onKey);
    window.addEventListener('open-chat', onOpen);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('open-chat', onOpen);
    };
  }, []);

  /* Escape closes; focus returns to the launcher after closing */
  const wasOpen = useRef(false);
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) launcherRef.current?.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  /* Keep the prompt focused when opening and after each answer */
  useEffect(() => {
    if (open && !pending) inputRef.current?.focus();
  }, [open, pending]);

  /* Keep the newest output in view */
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  const updateLast = (content) =>
    setMessages((prev) => [...prev.slice(0, -1), { role: 'assistant', content }]);

  const send = async (raw) => {
    const text = raw.trim();
    if (!text || pending) return;

    const history = [...messages, { role: 'user', content: text }];
    setMessages([...history, { role: 'assistant', content: '' }]);
    setInput('');
    setPending(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.body) throw new Error('No response body');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        updateLast(answer);
      }
      answer += decoder.decode();
      updateLast(answer.trim() || ERROR_TEXT);
    } catch {
      updateLast(ERROR_TEXT);
    } finally {
      setPending(false);
    }
  };

  const onKeyDown = (e) => {
    // ↑ on an empty prompt recalls the last question, like a shell
    if (e.key === 'ArrowUp' && !input) {
      const last = [...messages].reverse().find((m) => m.role === 'user');
      if (last) {
        e.preventDefault();
        setInput(last.content);
      }
    }
  };

  const fresh = !messages.some((m) => m.role === 'user');

  return (
    <>
      {open && (
        <section className="term console" role="dialog" aria-modal="false" aria-labelledby={titleId}>
          <div className="term-bar">
            <span className="term-dots" aria-hidden="true"><i /><i /><i /></span>
            <h2 id={titleId} className="term-title">
              {profile.shortName.toLowerCase()}@portfolio: ~/ask
            </h2>
            <button type="button" className="console-close" onClick={() => setOpen(false)} aria-label="Close chat">
              esc
            </button>
          </div>

          <div className="console-body" ref={bodyRef} aria-live="polite">
            <p className="console-line console-dim">
              {BOT} · answers questions about {profile.shortName.toLowerCase()}&apos;s work, in English or Taglish.
            </p>

            {fresh && (
              <div className="console-quick">
                <p className="console-line console-dim">try one:</p>
                <div className="console-chips">
                  {QUICK.map((q) => (
                    <button key={q.cmd} type="button" className="console-chip" onClick={() => send(q.question)}>
                      <span aria-hidden="true">&gt; </span>
                      {q.cmd}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) =>
              m.role === 'user' ? (
                <p key={i} className="console-line console-in">
                  <span className="prompt" aria-hidden="true">$</span> {m.content}
                </p>
              ) : m.content ? (
                <div key={i} className="console-out">
                  <FormattedText text={m.content} />
                </div>
              ) : (
                <p key={i} className="console-line console-dim" aria-label="Thinking">
                  thinking<span className="console-cursor" aria-hidden="true" />
                </p>
              ),
            )}
          </div>

          <form
            className="console-prompt"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <label htmlFor="console-input" className="prompt">$</label>
            <input
              id="console-input"
              ref={inputRef}
              className="console-input"
              autoComplete="off"
              spellCheck={false}
              maxLength={1000}
              placeholder={pending ? '' : 'ask me something…'}
              aria-label="Your question"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              disabled={pending}
            />
            <button type="submit" className="console-send" disabled={!input.trim() || pending} aria-label="Send">
              ↵
            </button>
          </form>
          <p className="console-hint" aria-hidden="true">↵ send · ↑ last question · esc close</p>
        </section>
      )}

      {!open && (
        <button
          ref={launcherRef}
          type="button"
          className="dock"
          onClick={() => setOpen(true)}
          aria-label="Open chat: ask about Charl"
        >
          <span className="dock-prompt" aria-hidden="true">&gt;_</span>
          <span className="dock-text">ask about {profile.shortName.toLowerCase()}</span>
          <kbd className="dock-kbd">{shortcut}</kbd>
        </button>
      )}
    </>
  );
}
