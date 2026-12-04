import experiences from '../data/experiences';
import ExperienceDuration from './ExperienceDuration';
import SectionHeader from './SectionHeader';
import Certificates from './Certificates';

/* Stable fake commit hash per role, purely decorative */
function shortHash(text) {
  let h = 5381;
  for (const ch of text) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0;
  return h.toString(16).padStart(7, '0').slice(0, 7);
}

export default function Experience() {
  return (
    <section className="section" aria-labelledby="log-heading">
      <div className="container">
        <SectionHeader
          id="log-heading"
          index="03"
          label="log"
          title="Career log"
          description="Where I've worked, newest first, from IT support to full-stack development."
        />

        <p className="log-cmd reveal" aria-hidden="true">
          <span className="prompt">$</span> git log --career
        </p>

        <ol className="log">
          {experiences.map((item, i) => {
            const isCurrent = item.period.includes('Present');
            return (
              <li key={item.id} className="log-entry reveal">
                <span className="log-node" aria-hidden="true" />
                <p className="log-meta">
                  <span className="log-hash">{shortHash(item.company + item.title)}</span>
                  {i === 0 && isCurrent && <span className="log-head">HEAD → now</span>}
                  <span className="log-date">
                    {item.period}
                    <span className="log-sep" aria-hidden="true">·</span>
                    <ExperienceDuration period={item.period} />
                  </span>
                </p>
                <h3 className="log-title">
                  {item.title} <span className="log-at">@ {item.company}</span>
                </h3>
                <ul className="log-points">
                  {item.highlights.map((point, j) => (
                    <li key={j}>{point}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>

        <Certificates />
      </div>
    </section>
  );
}
