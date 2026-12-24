import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, Terminal, X } from 'lucide-react';
import { profile } from '../data/portfolio';

export const navSections = [
  { id: 'identity', code: '01', label: 'Identity', moduleName: 'ENGINEER_IDENTITY' },
  { id: 'projects', code: '02', label: 'Systems', moduleName: 'CASE_STUDIES' },
  { id: 'stack', code: '03', label: 'Ecosystem', moduleName: 'TECH_ECOSYSTEM' },
  { id: 'open-source', code: '04', label: 'Open Source', moduleName: 'UPSTREAM_OSS' },
  { id: 'experience', code: '05', label: 'Experience', moduleName: 'EXPERIENCE_LOG' },
  { id: 'contact', code: '06', label: 'Contact', moduleName: 'DIRECT_CHANNELS' },
] as const;

type CommandHeaderProps = {
  activeSection: string;
  onOpenTerminal: () => void;
};

export function CommandHeader({ activeSection, onOpenTerminal }: CommandHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentModule =
    navSections.find((item) => item.id === activeSection)?.moduleName ?? 'INTELLIGENCE_CORE';

  return (
    <header className={`command-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="status-ribbon" role="region" aria-label="Portfolio system status">
        <div className="container status-ribbon-inner">
          <div className="status-group">
            <span className="status-item">
              <span className="status-led" aria-hidden="true" />
              PORTFOLIO: <strong>ONLINE</strong>
            </span>
            <span className="status-divider" aria-hidden="true">
              /
            </span>
            <span className="status-item hide-xs">
              INTERFACE: <strong>INTERACTIVE</strong>
            </span>
            <span className="status-divider hide-sm" aria-hidden="true">
              /
            </span>
            <span className="status-item hide-sm">
              FOCUS: <strong>ENGINEERING</strong>
            </span>
          </div>
          <div className="status-group">
            <span className="status-module">
              MODULE: <strong>{currentModule}</strong>
            </span>
            <button
              type="button"
              className="status-cmd-hint"
              onClick={onOpenTerminal}
              aria-label="Open interactive command terminal"
            >
              <span>CONSOLE</span>
              <kbd>⌘K</kbd>
            </button>
          </div>
        </div>
      </div>

      <nav className="nav-bar container" aria-label="Primary navigation">
        <a
          className="brand-mark"
          href="#top"
          onClick={() => setMenuOpen(false)}
          aria-label="Gaurav Kumar Thakur — Back to top"
        >
          <span className="brand-glyph" aria-hidden="true">
            <span className="glyph-core" />
            <span className="glyph-ring" />
          </span>
          <span className="brand-text">
            <strong>GAURAV</strong>
            <small>SYSTEMS // AI</small>
          </span>
        </a>

        <div className="nav-rail" role="list">
          {navSections.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                role="listitem"
                className={`nav-pill ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId={reduced ? undefined : 'nav-active-pill'}
                    className="nav-pill-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="nav-pill-code">{item.code}</span>
                <span className="nav-pill-label">{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className="nav-controls">
          <button
            type="button"
            className="terminal-trigger"
            onClick={onOpenTerminal}
            aria-label="Launch interactive CLI terminal"
          >
            <Terminal size={15} aria-hidden="true" />
            <span>CLI</span>
            <kbd>/</kbd>
          </button>
          <a className="nav-github" href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            initial={reduced ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            <div className="mobile-drawer-list">
              {navSections.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={activeSection === item.id ? 'is-active' : ''}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>
                    <small>{item.code}</small>
                    {item.label}
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="mobile-drawer-footer">
              <button
                type="button"
                className="btn btn-cyan"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenTerminal();
                }}
              >
                <Terminal size={16} aria-hidden="true" /> Launch Terminal
              </button>
              <a
                className="btn btn-ghost"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                GitHub <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
