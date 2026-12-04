import certificates from '../data/certificates';
import { ArrowUpRightIcon } from './icons';

/* Rendered inside the career log section as a small "ls" listing */
export default function Certificates() {
  if (certificates.length === 0) return null;

  return (
    <div className="certs reveal">
      <p className="log-cmd" aria-hidden="true">
        <span className="prompt">$</span> ls ./certificates
      </p>
      <h3 className="sr-only">Certificates and education</h3>

      <ul className="cert-table">
        {certificates.map((cert) => (
          <li key={cert.id} className="cert-row">
            <span className="cert-date">{cert.date}</span>
            <span className="cert-name">
              {cert.url ? (
                <a href={cert.url} target="_blank" rel="noopener noreferrer">
                  {cert.title}
                  <ArrowUpRightIcon size={13} />
                </a>
              ) : (
                cert.title
              )}
            </span>
            <span className="cert-issuer">{cert.issuer}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
