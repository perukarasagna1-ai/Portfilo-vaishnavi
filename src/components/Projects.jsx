import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, FolderGit2, Layers, Search, X } from 'lucide-react';
import { Reveal } from './Reveal';

const BANNER_GRADIENTS = {
  'from-indigo-500 to-cyan-400': 'linear-gradient(135deg, rgba(99,102,241,0.42), rgba(34,211,238,0.28))',
  'from-amber-400 to-rose-500': 'linear-gradient(135deg, rgba(251,191,36,0.38), rgba(244,63,94,0.3))',
  'from-emerald-400 to-teal-500': 'linear-gradient(135deg, rgba(52,211,153,0.38), rgba(20,184,166,0.28))',
  'from-violet-500 to-fuchsia-500': 'linear-gradient(135deg, rgba(139,92,246,0.4), rgba(217,70,239,0.28))',
  'from-sky-400 to-blue-600': 'linear-gradient(135deg, rgba(56,189,248,0.38), rgba(37,99,235,0.32))',
  'from-lime-400 to-emerald-600': 'linear-gradient(135deg, rgba(163,230,53,0.34), rgba(5,150,105,0.3))',
};

export function Projects({ categories, projects }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) => {
    const matchesCat = activeCategory === 'All' || project.category === activeCategory;
    if (!matchesCat) return false;
    if (!normalizedQuery) return true;
    return (
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.tagline.toLowerCase().includes(normalizedQuery) ||
      project.tech.some((t) => t.toLowerCase().includes(normalizedQuery))
    );
  });

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <Layers size={15} /> 03 // Featured Projects
            </span>
            <h2 className="section-title">
              Selected builds &amp;{' '}
              <span className="gradient-text">real-world engineering.</span>
            </h2>
            <p className="section-subtitle">
              Filter by category or search technologies, and click any project for architecture notes and outcomes.
            </p>
          </div>
        </Reveal>

        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="Project categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={16} />
            <input
              type="search"
              className="search-input"
              placeholder="Search React, Python, AI..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search projects by title or technology"
            />
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="glass-card" style={{ textAlign: 'center', padding: '44px 24px' }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '12px' }}>
              No projects match &ldquo;{query}&rdquo; in {activeCategory}.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 60}>
                <article className="project-card">
                  <div
                    className="project-banner"
                    style={{
                      background: BANNER_GRADIENTS[project.accent] || undefined,
                    }}
                  >
                    <div className="project-banner-pattern" />
                    <div className="project-banner-top">
                      <span className="project-badge">{project.category}</span>
                      <span className="project-badge">{project.year}</span>
                    </div>

                    <div className="project-metrics-mini">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="metric-pill">
                          {m.label}: <strong>{m.value}</strong>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="project-body">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-tagline">{project.tagline}</p>

                    <div className="tag-row">
                      {project.tech.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="project-footer">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setSelectedProject(project)}
                      >
                        Case Study
                        <ArrowUpRight size={15} />
                      </button>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="social-chip"
                        aria-label={`Source code for ${project.title}`}
                      >
                        <FolderGit2 size={15} />
                        Code
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="section-eyebrow" style={{ marginBottom: '6px' }}>
                  {selectedProject.category} • {selectedProject.year}
                </span>
                <h3 style={{ fontSize: '1.6rem' }}>{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
              {selectedProject.description}
            </p>

            <div className="about-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '20px' }}>
              <div className="highlight-item">
                <div className="highlight-k">Engineering Challenge</div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {selectedProject.challenge}
                </p>
              </div>
              <div className="highlight-item">
                <div className="highlight-k">Architecture Solution</div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '10px' }}>Key Highlights</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selectedProject.features.map((feat) => (
                  <div
                    key={feat}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      color: 'var(--text-secondary)',
                      fontSize: '0.92rem',
                    }}
                  >
                    <CheckCircle2 size={16} style={{ color: 'var(--accent-secondary)', flexShrink: 0 }} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="tag-row" style={{ marginBottom: '22px' }}>
              {selectedProject.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a
                href={selectedProject.liveUrl}
                className="btn btn-primary btn-sm"
                onClick={() => setSelectedProject(null)}
              >
                Request Live Demo
                <ArrowUpRight size={15} />
              </a>
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <FolderGit2 size={15} />
                View Repository
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
