'use client';
import { useEffect, useState } from 'react';

const LINES = [
  { text: 'npm run portfolio', kind: 'cmd' },
  { text: 'loading projects', kind: 'ok' },
  { text: 'reading career log', kind: 'ok' },
  { text: 'starting charl-bot', kind: 'ok' },
  { text: 'ready. welcome in.', kind: 'done' },
];
const STEP_MS = 320;

export default function LoadingScreen() {
  const [shown, setShown] = useState(1);
  const [fadeOut, setFadeOut] = useState(false);
  const [gone, setGone] = useState(false);

  /* Keep the page from scrolling behind the overlay */
  useEffect(() => {
    const els = [document.documentElement, document.body];
    els.forEach((el) => el.classList.toggle('loading-active', !gone));
    return () => els.forEach((el) => el.classList.remove('loading-active'));
  }, [gone]);

  useEffect(() => {
    const timers = LINES.slice(1).map((_, i) => setTimeout(() => setShown(i + 2), STEP_MS * (i + 1)));
    const total = STEP_MS * LINES.length;
    timers.push(setTimeout(() => setFadeOut(true), total + 250));
    timers.push(setTimeout(() => setGone(true), total + 700));
    return () => timers.forEach(clearTimeout);
  }, []);

  if (gone) return null;

  return (
    <div className={`boot${fadeOut ? ' boot--out' : ''}`} aria-hidden="true">
      <div className="boot-box">
        {LINES.slice(0, shown).map((line) => (
          <p key={line.text} className={`boot-line boot-line--${line.kind}`}>
            <span className="boot-mark">{line.kind === 'cmd' ? '$' : line.kind === 'ok' ? '✓' : '→'}</span>
            {line.text}
          </p>
        ))}
        <span className="boot-cursor" />
      </div>
    </div>
  );
}
