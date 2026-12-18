import { useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Personal Details' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  personal,
  activeSection,
  scrolled,
  theme,
  onToggleTheme,
  onOpenResume,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = () => {
    setDrawerOpen(false);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#home" className="brand" aria-label={`${personal.name} home`}>
            <span className="brand-mark">{personal.monogram}</span>
            <span>
              <span className="brand-name">{personal.name}</span>
              <span className="brand-sub">PORTFOLIO // 2026</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              type="button"
              className="btn btn-primary btn-sm desktop-only"
              onClick={onOpenResume}
            >
              <FileText size={16} />
              Resume
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={() => setDrawerOpen(false)}
        >
          <div className="mobile-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="brand-name">{personal.name}</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mobile-drawer-links">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setDrawerOpen(false);
                onOpenResume();
              }}
            >
              <FileText size={16} />
              View Interactive Resume
            </button>
          </div>
        </div>
      )}
    </>
  );
}
