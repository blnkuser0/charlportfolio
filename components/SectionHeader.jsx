/* "01 // work" label with a rule, then the section title */
export default function SectionHeader({ id, index, label, title, description }) {
  return (
    <div className="sec-head reveal">
      <p className="sec-label">
        <span className="sec-index">{index}</span>
        <span className="sec-slash" aria-hidden="true">//</span>
        {label}
        <span className="sec-rule" aria-hidden="true" />
      </p>
      <h2 id={id} className="sec-title">{title}</h2>
      {description && <p className="sec-desc">{description}</p>}
    </div>
  );
}
