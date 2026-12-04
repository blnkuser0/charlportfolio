import profile, { highlights } from "../data/profile";
import experiences from "../data/experiences";
import projects from "../data/projects";
import { getYearsExp } from "../lib/experience";
import TypingRole from "./TypingRole";
import { ArrowRightIcon, DownloadIcon } from "./icons";

/* Tiny JSON "syntax highlighter" for the code window */
const Key = ({ children }) => <span className="tk-key">&quot;{children}&quot;</span>;
const Str = ({ children }) => <span className="tk-str">&quot;{children}&quot;</span>;
const P = ({ children }) => <span className="tk-punct">{children}</span>;

export default function Home() {
  const yearsExp = getYearsExp(experiences);
  const current = experiences.find((e) => e.period.includes("Present"));
  const companyShort = current?.company.split(" ").slice(0, 2).join(" ");

  const stats = [
    { value: `${yearsExp}+`, label: "years building for the web" },
    { value: `${projects.length}`, label: "projects shipped" },
    ...highlights,
  ];

  return (
    <section className="hero" aria-labelledby="home-heading">
      <div className="hero-bg" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-cmd">
            <span className="prompt">$</span> whoami
          </p>

          <h1 id="home-heading" className="hero-name">
            Charl Eduard
            <br />
            Narvaez<span className="hero-name-caret" aria-hidden="true" />
          </h1>

          <p className="hero-role">
            <span className="hero-role-arrow" aria-hidden="true">→</span>
            <TypingRole phrases={profile.roles} />
          </p>

          <p className="hero-intro">{profile.intro}</p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              See my work
              <ArrowRightIcon />
            </a>
            <a href={profile.resume} download="Charl-Eduard-Narvaez-CV" className="btn btn-ghost">
              <DownloadIcon />
              resume.pdf
            </a>
          </div>

          <ul className="hero-links" aria-label="Elsewhere">
            <li>
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">github ↗</a>
            </li>
            <li>
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">linkedin ↗</a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`}>email ↗</a>
            </li>
          </ul>
        </div>

        <div className="hero-visual">
          <div className="hero-photo">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
          </div>

          <p className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            open to work
          </p>

          <div className="term hero-code" aria-label="Profile summary">
            <div className="term-bar">
              <span className="term-dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="term-title">charl.json</span>
            </div>
            <pre className="term-body">
              <P>{"{"}</P>
              {"\n  "}<Key>role</Key><P>: </P><Str>full-stack developer</Str><P>,</P>
              {"\n  "}<Key>stack</Key><P>: [</P><Str>next.js</Str><P>, </P><Str>node.js</Str><P>, </P><Str>ts</Str><P>],</P>
              {"\n  "}<Key>experience</Key><P>: </P><Str>{yearsExp}+ years</Str><P>,</P>
              {current && (
                <>
                  {"\n  "}<Key>currently</Key><P>: </P><Str>{companyShort}</Str><P>,</P>
                </>
              )}
              {"\n  "}<Key>based_in</Key><P>: </P><Str>{profile.location}</Str>
              {"\n"}<P>{"}"}</P>
            </pre>
          </div>
        </div>
      </div>

      <div className="container">
        <dl className="hero-stats">
          {stats.map((s) => (
            <div key={s.label} className="hero-stat">
              <dt className="hero-stat-label">{s.label}</dt>
              <dd className="hero-stat-value">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
