'use client';
import { useEffect, useState } from 'react';

/* Types each phrase, pauses, deletes it, then moves to the next one */
export default function TypingRole({ phrases, typeMs = 70, holdMs = 1800 }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(phrases[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const target = phrases[index];
    let delay = deleting ? typeMs / 2 : typeMs;
    if (!deleting && text === target) delay = holdMs;
    if (deleting && text === '') delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === target) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else {
        setText(deleting ? target.slice(0, text.length - 1) : target.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, phrases, typeMs, holdMs]);

  return (
    <span className="typing">
      <span className="sr-only">{phrases.join(', ')}</span>
      <span aria-hidden="true">{text}</span>
      <span className="typing-caret" aria-hidden="true" />
    </span>
  );
}
