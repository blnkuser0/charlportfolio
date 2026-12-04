import profile from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-text">
          <span className="prompt">$</span> echo &quot;&copy; {year} {profile.name.toLowerCase()}&quot;
          <span className="footer-dim"> · built with next.js</span>
        </p>
        <a href="#top" className="text-link text-link--muted">
          cd ~ ↑
        </a>
      </div>
    </footer>
  );
}
