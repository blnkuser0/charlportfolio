import Link from 'next/link';
import ProjectImageSlider from './ProjectImageSlider';
import ProjectPreview from './ProjectPreview';
import SectionHeader from './SectionHeader';
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from './icons';

/* `github` can be a single repo URL or a list of { label, url } (e.g. frontend + backend) */
function getRepos(github) {
  if (Array.isArray(github)) return github;
  return github ? [{ url: github }] : [];
}

export default function Projects({
  items = [],
  index = '01',
  label = 'work',
  title = "Things I've shipped",
  description = "A mix of client platforms I built on the job and side projects I made to learn something new.",
  showViewAll = false,
}) {
  return (
    <section className="section" aria-labelledby="work-heading">
      <div className="container">
        <SectionHeader id="work-heading" index={index} label={label} title={title} description={description} />

        <ol className="work-list">
          {items.map((it, i) => {
            const repos = getRepos(it.github);
            const hasActions = Boolean(it.url) || it.features?.length > 0 || repos.length > 0;

            return (
              <li key={it.id} className={`work-item reveal${i % 2 ? ' work-item--flip' : ''}`}>
                <div className="work-media">
                  <ProjectImageSlider images={it.images ?? (it.image ? [it.image] : [])} alt={it.title} />
                </div>

                <div className="work-info">
                  <p className="work-num">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="work-title">{it.title}</h3>
                  <p className="work-desc">{it.description}</p>

                  <ul className="work-tech" aria-label="Technologies used">
                    {it.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>

                  {hasActions ? (
                    <div className="work-actions">
                      {it.url && (
                        <a href={it.url} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`Live demo of ${it.title}`}>
                          live demo
                          <ArrowUpRightIcon />
                        </a>
                      )}

                      {it.features?.length > 0 && <ProjectPreview title={it.title} features={it.features} />}

                      {repos.map((repo) => (
                        <a
                          key={repo.url}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link text-link--muted"
                          aria-label={`${repo.label ? `${repo.label} ` : ''}GitHub repository of ${it.title}`}
                        >
                          <GitHubIcon size={14} />
                          {repo.label ? repo.label.toLowerCase() : 'source'}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="work-private">private / client project</p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {showViewAll && (
          <div className="section-cta reveal">
            <Link href="/projects" className="btn btn-ghost">
              ls ./all-projects
              <ArrowRightIcon />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
