import skills from '../data/skills';
import { services } from '../data/profile';
import SectionHeader from './SectionHeader';

export default function TechStack() {
  return (
    <section className="section section--alt" aria-labelledby="stack-heading">
      <div className="container">
        <SectionHeader
          id="stack-heading"
          index="02"
          label="stack"
          title="What I do, and what I use"
          description="I build and maintain production-ready applications that solve real business problems, from customer engagement to workforce management."
        />

        <div className="stack-grid">
          <ol className="do-list">
            {services.map((s, i) => (
              <li key={s.id} className="do-item reveal">
                <span className="do-num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="do-title">{s.title}</h3>
                  <p className="do-text">{s.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="term stack-term reveal">
            <div className="term-bar">
              <span className="term-dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="term-title">stack.yml</span>
            </div>
            <div className="term-body stack-body">
              <p className="tk-comment"># tools I use day to day</p>
              {skills.map((group) => (
                <div key={group.id} className="stack-group">
                  <h3 className="stack-key">
                    <span className="tk-key">{group.title.toLowerCase()}</span>
                    <span className="tk-punct">:</span>
                  </h3>
                  <ul className="stack-values">
                    {group.items.map((item) => (
                      <li key={item}>
                        <span className="tk-punct" aria-hidden="true">- </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
