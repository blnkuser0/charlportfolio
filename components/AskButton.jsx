'use client';

/* Opens the chat console from anywhere on the page */
export default function AskButton({ children, className = 'btn btn-ghost' }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event('open-chat'))}>
      {children}
    </button>
  );
}
