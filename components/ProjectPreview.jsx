'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const Chevron = ({ left = false }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points={left ? '15 18 9 12 15 6' : '9 18 15 12 9 6'} />
  </svg>
);

export default function ProjectPreview({ title, features = [] }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const activeTabRef = useRef(null);
  const touchX = useRef(null);
  const titleId = useId();
  const count = features.length;

  const go = (step) => setIndex((i) => (i + step + count) % count);

  /* Lock page scroll, focus the dialog, and wire up keyboard controls while open */
  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const html = document.documentElement;
    html.classList.add('preview-open');
    document.body.classList.add('preview-open');
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
      else if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % count);
      else if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + count) % count);
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      html.classList.remove('preview-open');
      document.body.classList.remove('preview-open');
      trigger?.focus();
    };
  }, [open, count]);

  /* Keep the active feature chip visible on narrow screens */
  useEffect(() => {
    activeTabRef.current?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [index, open]);

  if (count === 0) return null;

  const current = features[index];

  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="btn-live-demo btn-preview"
        aria-haspopup="dialog"
        onClick={() => {
          setIndex(0);
          setOpen(true);
        }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
        Preview Features
      </button>

      {open &&
        createPortal(
          <div className="pp-overlay" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
            <div className="pp-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId}>
              <div className="pp-head">
                <div>
                  <p className="pp-eyebrow">
                    {title} · {index + 1} / {count}
                  </p>
                  <h3 id={titleId} className="pp-title">{current.title}</h3>
                </div>
                <button ref={closeRef} type="button" className="pp-close" onClick={() => setOpen(false)} aria-label="Close preview">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              <div
                className="pp-stage"
                onTouchStart={(e) => {
                  touchX.current = e.touches[0].clientX;
                }}
                onTouchEnd={onTouchEnd}
              >
                <img key={current.image} src={current.image} alt={`${title} — ${current.title}`} className="pp-img" />

                {count > 1 && (
                  <>
                    <button type="button" className="pp-nav pp-prev" onClick={() => go(-1)} aria-label="Previous feature">
                      <Chevron left />
                    </button>
                    <button type="button" className="pp-nav pp-next" onClick={() => go(1)} aria-label="Next feature">
                      <Chevron />
                    </button>
                  </>
                )}
              </div>

              <p className="pp-desc">{current.description}</p>

              <div className="pp-tabs" aria-label={`${title} features`}>
                {features.map((f, i) => (
                  <button
                    key={f.title}
                    ref={i === index ? activeTabRef : null}
                    type="button"
                    className={`pp-tab${i === index ? ' pp-tab--active' : ''}`}
                    aria-current={i === index ? 'true' : undefined}
                    onClick={() => setIndex(i)}
                  >
                    {f.title}
                  </button>
                ))}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
