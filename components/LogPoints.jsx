'use client';

import { useId, useState } from 'react';

const VISIBLE = 3;

/* "Suprah CRM: Build ..." renders the short label before the colon in bold */
function Point({ text }) {
  const match = text.match(/^([^:]{2,40}):\s+(.+)$/s);
  if (!match) return text;
  return (
    <>
      <strong className="log-label">{match[1]}:</strong> {match[2]}
    </>
  );
}

/*
  Career-log bullets. Long lists show the first few; the rest slide open while the
  entry is hovered (mouse) or after pressing the toggle (touch and keyboard).
*/
export default function LogPoints({ points }) {
  const [open, setOpen] = useState(false);
  const moreId = useId();

  if (points.length <= VISIBLE) {
    return (
      <ul className="log-points">
        {points.map((point, i) => (
          <li key={i}><Point text={point} /></li>
        ))}
      </ul>
    );
  }

  const shown = points.slice(0, VISIBLE);
  const hidden = points.slice(VISIBLE);

  return (
    <div className={`log-expand${open ? ' is-open' : ''}`}>
      <ul className="log-points">
        {shown.map((point, i) => (
          <li key={i}><Point text={point} /></li>
        ))}
      </ul>

      <div className="log-more" id={moreId}>
        <ul className="log-points log-points--more">
          {hidden.map((point, i) => (
            <li key={i}><Point text={point} /></li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        className="log-more-btn"
        aria-expanded={open}
        aria-controls={moreId}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          '− show less'
        ) : (
          <>
            + {hidden.length} more<span className="log-more-hint"> · hover to expand</span>
          </>
        )}
      </button>
    </div>
  );
}
