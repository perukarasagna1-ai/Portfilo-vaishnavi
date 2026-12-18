export function Footer({ personal }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ color: 'var(--text-primary)' }}>{personal.name}</strong> — Designed &amp; engineered with precision.
        </div>
        <div style={{ display: 'flex', gap: '18px' }}>
          <a href="#about">Personal Details</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </div>
        <div>© {year} {personal.name}</div>
      </div>
    </footer>
  );
}
