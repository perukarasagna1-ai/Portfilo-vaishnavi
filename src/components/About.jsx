import { Globe, GraduationCap, MapPin, User } from 'lucide-react';
import { Reveal } from './Reveal';

export function About({ personal }) {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <User size={15} /> 01 // Personal Details
            </span>
            <h2 className="section-title">
              Engineering with empathy, clarity &amp;{' '}
              <span className="gradient-text">measurable craft.</span>
            </h2>
            <p className="section-subtitle">
              A closer look at who I am, my background, and the engineering principles behind my work.
            </p>
          </div>
        </Reveal>

        <div className="about-grid">
          <Reveal delay={80}>
            <div className="glass-card about-story">
              <div className="about-profile-row">
                {personal.photo && (
                  <div className="about-portrait-frame">
                    <div style={{ width: '100%', height: '100%', borderRadius: '18px', overflow: 'hidden' }}>
                      <img
                        src={personal.photo}
                        alt={personal.name}
                        className="about-portrait-img"
                      />
                    </div>
                  </div>
                )}
                <div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '4px' }}>
                    About {personal.name}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--accent-secondary)', fontWeight: 500 }}>
                    {personal.role}
                  </p>
                </div>
              </div>
              {personal.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <div className="detail-badges">
                <span className="detail-chip">
                  <MapPin size={15} style={{ color: 'var(--accent-secondary)' }} />
                  {personal.location}
                </span>
                <span className="detail-chip">
                  <GraduationCap size={15} style={{ color: 'var(--accent-primary)' }} />
                  {personal.degree}
                </span>
                <span className="detail-chip">
                  <Globe size={15} style={{ color: 'var(--accent-warm)' }} />
                  Languages: {personal.languages.join(', ')}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="glass-card">
              <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Quick Profile Matrix</h3>
              <div className="highlights-list">
                {personal.highlights.map((item) => (
                  <div key={item.label} className="highlight-item">
                    <div className="highlight-k">{item.label}</div>
                    <div className="highlight-v">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
