import { useState } from 'react';
import { Award, Briefcase, Trophy } from 'lucide-react';
import { Reveal } from './Reveal';

export function Achievements({ achievements, timeline }) {
  const [view, setView] = useState('achievements');

  return (
    <section id="achievements" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <Trophy size={15} /> 04 // Achievements &amp; Milestones
            </span>
            <h2 className="section-title">
              Recognition, certifications &amp;{' '}
              <span className="gradient-text">career journey.</span>
            </h2>
            <p className="section-subtitle">
              Switch between awards &amp; certifications or my education and leadership timeline.
            </p>
          </div>
        </Reveal>

        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="Achievement view switcher">
            <button
              type="button"
              role="tab"
              aria-selected={view === 'achievements'}
              className={`filter-tab ${view === 'achievements' ? 'active' : ''}`}
              onClick={() => setView('achievements')}
            >
              Awards &amp; Certifications ({achievements.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'timeline'}
              className={`filter-tab ${view === 'timeline' ? 'active' : ''}`}
              onClick={() => setView('timeline')}
            >
              Experience &amp; Education ({timeline.length})
            </button>
          </div>
        </div>

        {view === 'achievements' ? (
          <div className="achievements-grid">
            {achievements.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 55}>
                <article className="achievement-card">
                  <div className="achievement-head">
                    <div className="achievement-icon">
                      <Award size={20} />
                    </div>
                    <span className="achievement-badge">{item.badge}</span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', lineHeight: 1.3 }}>{item.title}</h3>
                  <div className="achievement-meta">
                    {item.issuer} • {item.date}
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="timeline-list">
            {timeline.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70}>
                <article className="timeline-item">
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-head">
                    <h3 style={{ fontSize: '1.15rem' }}>{item.title}</h3>
                    <span className="timeline-period">{item.period}</span>
                  </div>
                  <div className="timeline-org">
                    <Briefcase
                      size={14}
                      style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
                    />
                    {item.org} • {item.type}
                  </div>
                  <ul className="timeline-points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
