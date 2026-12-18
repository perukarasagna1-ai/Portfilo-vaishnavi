import { useEffect, useState } from 'react';
import { ArrowUp, CheckCircle2 } from 'lucide-react';
import { portfolioData } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'achievements', 'contact'];

export function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('pv-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    localStorage.setItem('pv-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;

      setScrollProgress(progress);
      setScrolled(scrollTop > 16);
      setShowBackToTop(scrollTop > 420);

      for (let i = SECTION_IDS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(SECTION_IDS[i]);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 2800);
  };

  return (
    <>
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-orb orb-1" />
        <div className="ambient-orb orb-2" />
        <div className="ambient-orb orb-3" />
        <div className="ambient-grid" />
      </div>

      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      <Navbar
        personal={portfolioData.personal}
        activeSection={activeSection}
        scrolled={scrolled}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero
          personal={portfolioData.personal}
          onOpenResume={() => setResumeOpen(true)}
        />
        <About personal={portfolioData.personal} />
        <Skills
          categories={portfolioData.skillCategories}
          skills={portfolioData.skills}
        />
        <Projects
          categories={portfolioData.projectCategories}
          projects={portfolioData.projects}
        />
        <Achievements
          achievements={portfolioData.achievements}
          timeline={portfolioData.timeline}
        />
        <Contact
          personal={portfolioData.personal}
          contactConfig={portfolioData.contact}
          onNotify={showToast}
        />
      </main>

      <Footer personal={portfolioData.personal} />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        data={portfolioData}
      />

      {showBackToTop && (
        <button
          type="button"
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} style={{ color: 'var(--accent-secondary)' }} />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}

export default App;
