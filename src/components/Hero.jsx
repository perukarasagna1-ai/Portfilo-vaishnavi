import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Twitter,
} from 'lucide-react';

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frameId;
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const SOCIAL_ICON_MAP = {
  GitHub: Github,
  LinkedIn: Linkedin,
  'X / Twitter': Twitter,
};

export function Hero({ personal, onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const roles = personal.rolesTyped;
    const current = roles[roleIndex];

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (charIndex < current.length) {
            setCharIndex((c) => c + 1);
          } else {
            setTimeout(() => setDeleting(true), 1250);
          }
        } else if (charIndex > 0) {
          setCharIndex((c) => c - 1);
        } else {
          setDeleting(false);
          setRoleIndex((idx) => (idx + 1) % roles.length);
        }
      },
      deleting ? 34 : 62
    );

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex, personal.rolesTyped]);

  const currentRoleText = personal.rolesTyped[roleIndex].slice(0, charIndex);

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="status-dot" />
            <span>{personal.availability}</span>
          </div>

          <p className="hero-name-kicker">// Hello, I&apos;m</p>
          <h1 className="hero-title">
            <span className="gradient-text">{personal.name}</span>
          </h1>

          <div className="hero-typed-row" aria-live="polite">
            <Sparkles size={20} style={{ color: 'var(--accent-warm)', flexShrink: 0 }} />
            <span>
              {currentRoleText}
              <span className="typed-cursor" aria-hidden="true" />
            </span>
          </div>

          <p className="hero-tagline">{personal.tagline}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              Explore Projects
              <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={17} />
              Contact Me
            </a>
            <button type="button" className="btn btn-secondary" onClick={onOpenResume}>
              <FileText size={17} />
              Resume
            </button>
          </div>

          <div className="hero-socials">
            {personal.socials.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.label] || ExternalLink;
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-chip"
                >
                  <Icon size={15} />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <aside className="hero-card" aria-label="Personal snapshot">
          <div className="hero-card-glow" />
          {personal.photo && (
            <div className="hero-portrait-banner">
              <img
                src={personal.photo}
                alt={`${personal.name} portrait`}
                className="hero-portrait-img"
              />
              <div className="hero-portrait-overlay">
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: '#fff' }}>
                    {personal.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(244, 247, 255, 0.85)' }}>
                    {personal.role}
                  </div>
                </div>
                <span className="project-badge" style={{ background: 'rgba(45, 212, 191, 0.22)', borderColor: 'rgba(45, 212, 191, 0.5)' }}>
                  Verified Profile
                </span>
              </div>
            </div>
          )}

          {!personal.photo && (
            <div className="avatar-header">
              <div className="avatar-ring">
                <div className="avatar-core">{personal.monogram}</div>
              </div>
              <div className="avatar-meta">
                <h3>{personal.name}</h3>
                <p>{personal.role}</p>
              </div>
            </div>
          )}

          <div className="profile-facts">
            <div className="fact-row">
              <span className="fact-label">
                <MapPin size={15} /> Location
              </span>
              <span className="fact-value">{personal.location}</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">
                <GraduationCap size={15} /> Degree
              </span>
              <span className="fact-value">{personal.degree}</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">
                <Mail size={15} /> Email
              </span>
              <span className="fact-value">{personal.email}</span>
            </div>
          </div>

          <div className="stats-grid">
            {personal.stats.map((stat) => (
              <div key={stat.label} className="stat-box">
                <div className="stat-num">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
