import profile from '../data/profile';
import experiences from '../data/experiences';
import { getYearsExp } from '../lib/experience';
import SectionHeader from './SectionHeader';
import AskButton from './AskButton';

export default function About() {
  const yearsExp = getYearsExp(experiences);
  const current = experiences.find((e) => e.period.includes('Present'));

  const facts = [
    ['location', profile.location],
    ['experience', `${yearsExp}+ years, ${experiences.length} roles`],
    ...(current ? [['currently', `${current.title} @ ${current.company}`]] : []),
    ['focus', profile.focus],
    ['education', profile.education],
  ];

  return (
    <section className="section section--alt" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader id="about-heading" index="04" label="about" title="A bit about me" />

        <div className="about-grid">
          <blockquote className="about-quote reveal">
            <span className="about-quote-mark" aria-hidden="true">“</span>
            {profile.statement}
          </blockquote>

          <div className="about-body reveal">
            {profile.about.map((para) => (
              <p key={para.slice(0, 24)} className="about-text">{para}</p>
            ))}

            <dl className="facts">
              {facts.map(([key, value]) => (
                <div key={key} className="fact">
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <AskButton>
              <span className="prompt" aria-hidden="true">&gt;_</span>
              ask my bot anything about me
            </AskButton>
          </div>
        </div>
      </div>
    </section>
  );
}
