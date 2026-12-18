import { useEffect, useRef, useState } from 'react';
import { Code2 } from 'lucide-react';
import { Reveal } from './Reveal';

export function Skills({ categories, skills }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [animateBars, setAnimateBars] = useState(false);
  const gridRef = useRef(null);

  useEffect(() => {
    const node = gridRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateBars(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const filteredSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <Code2 size={15} /> 02 // Technical Skills
            </span>
            <h2 className="section-title">
              Full-stack toolkit built for{' '}
              <span className="gradient-text">speed &amp; scale.</span>
            </h2>
            <p className="section-subtitle">
              Filter by domain to inspect my core engineering capabilities, proficiency, and daily technologies.
            </p>
          </div>
        </Reveal>

        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="Skill categories">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div ref={gridRef} className="skills-grid">
          {filteredSkills.map((skill, idx) => (
            <Reveal key={skill.name} delay={idx * 45}>
              <article className="skill-card">
                <div className="skill-top">
                  <div>
                    <h3 className="skill-name">{skill.name}</h3>
                    <div className="skill-cat">
                      {skill.category} • {skill.experience}
                    </div>
                  </div>
                  <span className="skill-pct">{skill.level}%</span>
                </div>

                <p className="skill-desc">{skill.summary}</p>

                <div
                  className="progress-track"
                  role="progressbar"
                  aria-valuenow={skill.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${skill.name} proficiency`}
                >
                  <div
                    className="progress-fill"
                    style={{ width: animateBars ? `${skill.level}%` : '0%' }}
                  />
                </div>

                <div className="tag-row">
                  {skill.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
