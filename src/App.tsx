import { useEffect, useState, type CSSProperties } from 'react';
import { MotionConfig } from 'framer-motion';
import { CommandHeader, navSections } from './components/CommandHeader';
import { HeroSection } from './components/HeroSection';
import { IdentitySection } from './components/IdentitySection';
import { ProjectsSection } from './components/ProjectsSection';
import { TechEcosystemSection } from './components/TechEcosystemSection';
import { OpenSourceSection } from './components/OpenSourceSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { CommandTerminal } from './components/CommandTerminal';

export default function App() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('top');
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    let scheduled = false;
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
      scheduled = false;
    };

    const onScroll = () => {
      if (!scheduled) {
        scheduled = true;
        window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const sectionIds = ['top', ...navSections.map((s) => s.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -58% 0px', threshold: [0, 0.15, 0.4, 0.7] },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (!isEditable && event.key === '/' && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        setTerminalOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div
        className="reading-progress"
        style={{ '--progress': progress } as CSSProperties}
        aria-hidden="true"
      />

      <CommandHeader activeSection={activeSection} onOpenTerminal={() => setTerminalOpen(true)} />

      <main id="main">
        <HeroSection onOpenTerminal={() => setTerminalOpen(true)} />
        <IdentitySection />
        <ProjectsSection />
        <TechEcosystemSection />
        <OpenSourceSection />
        <ExperienceSection />
        <ContactSection onOpenTerminal={() => setTerminalOpen(true)} />
      </main>

      <CommandTerminal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </MotionConfig>
  );
}
