import Link from 'next/link';
import ProjectImageSlider from './ProjectImageSlider';
import ProjectPreview from './ProjectPreview';

/* `github` can be a single repo URL or a list of { label, url } (e.g. frontend + backend) */
function getRepos(github) {
  if (Array.isArray(github)) return github;
  return github ? [{ url: github }] : [];
}

export default function Projects({ items = [], title = 'Featured Projects', showViewAll = false }) {
  return (
    <section className="projects-section" aria-labelledby="projects-heading">
      <div className="section-header">
        <h2 id="projects-heading" className="section-title">{title}</h2>
        <div className="section-underline" />
      </div>

      <div className="projects-grid" role="list">
        {items.map((it) => {
          const repos = getRepos(it.github);
          const hasActions = Boolean(it.url) || it.features?.length > 0 || repos.length > 0;

          return (
            <article key={it.id} className="project-card" role="listitem" aria-label={it.title}>
              <div className="project-media">
                <ProjectImageSlider
                  images={it.images ?? (it.image ? [it.image] : [])}
                  alt={it.title}
                />
              </div>

              <div className="project-body">
                <h3 className="project-title">{it.title}</h3>
                <p className="project-desc">{it.description}</p>

                <div className="project-tags" aria-label="Technologies used">
                  {it.tech.map((t) => (
                    <span key={t} className="project-tag">{t}</span>
                  ))}
                </div>

                {hasActions && (
                  <div className="project-actions">
                    {it.url && (
                      <a
                        href={it.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-live-demo"
                        aria-label={`Live demo of ${it.title}`}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                          <polyline points="15,3 21,3 21,9"/>
                          <line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                        Live Demo
                      </a>
                    )}

                    {it.features?.length > 0 && (
                      <ProjectPreview title={it.title} features={it.features} />
                    )}

                    {repos.map((repo) => (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn-github-icon${repo.label ? ' btn-github-icon--labeled' : ''}`}
                        aria-label={`${repo.label ? `${repo.label} ` : ''}GitHub repository of ${it.title}`}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.647.35-1.087.636-1.337-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/>
                        </svg>
                        {repo.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {showViewAll && (
        <div className="view-all-wrap">
          <Link href="/projects" className="btn-view-all">
            View All Projects
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </Link>
        </div>
      )}
    </section>
  );
}
