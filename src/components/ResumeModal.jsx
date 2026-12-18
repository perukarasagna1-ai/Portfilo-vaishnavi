import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';

export function ResumeModal({ open, onClose, data }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const { personal, skills, projects, achievements, timeline } = data;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${personal.name} Resume`}
      onClick={onClose}
    >
      <div className="modal-panel" style={{ maxWidth: '820px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header no-print">
          <div>
            <span className="section-eyebrow">Interactive Resume</span>
            <h3 style={{ fontSize: '1.5rem', marginTop: '4px' }}>{personal.name}</h3>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => window.print()}
            >
              <Printer size={15} />
              Print / Save PDF
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close resume">
              <X size={18} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingBottom: '14px', borderBottom: '1px solid var(--border-subtle)' }}>
            {personal.photo && (
              <div className="avatar-ring" style={{ width: '68px', height: '68px', borderRadius: '16px' }}>
                <div className="avatar-core" style={{ borderRadius: '14px' }}>
                  <img src={personal.photo} alt={personal.name} className="avatar-photo" />
                </div>
              </div>
            )}
            <div>
              <h2 style={{ fontSize: '1.65rem', marginBottom: '4px' }}>{personal.name}</h2>
              <p style={{ color: 'var(--accent-secondary)', fontWeight: 500, marginBottom: '6px' }}>
                {personal.role}
              </p>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {personal.location} • {personal.email} • {personal.degree}
              </p>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', color: 'var(--accent-primary)', marginBottom: '8px' }}>
              CORE SKILLS
            </h4>
            <div className="tag-row">
              {skills.map((s) => (
                <span key={s.name} className="tag">
                  {s.name} ({s.level}%)
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', color: 'var(--accent-primary)', marginBottom: '10px' }}>
              EXPERIENCE &amp; EDUCATION
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {timeline.map((item) => (
                <div key={item.title}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                    <span>{item.title} — {item.org}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {item.period}
                    </span>
                  </div>
                  <ul className="timeline-points" style={{ marginTop: '4px' }}>
                    {item.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', color: 'var(--accent-primary)', marginBottom: '8px' }}>
              KEY PROJECTS &amp; ACHIEVEMENTS
            </h4>
            <ul className="timeline-points">
              {projects.slice(0, 3).map((p) => (
                <li key={p.id}>
                  <strong>{p.title}:</strong> {p.tagline}
                </li>
              ))}
              {achievements.slice(0, 3).map((a) => (
                <li key={a.title}>
                  <strong>{a.title}</strong> ({a.issuer}, {a.date})
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
