import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, FileText, Github, Terminal } from 'lucide-react';
import { contributions, profile, projects } from '../data/portfolio';
import { IntelligenceCore } from './IntelligenceCore';
import { EASE_OUT_EXPO, MagneticAnchor, MagneticButton } from './MotionPrimitives';

type HeroSectionProps = {
  onOpenTerminal: () => void;
};

export function HeroSection({ onOpenTerminal }: HeroSectionProps) {
  const reduced = useReducedMotion();
  const mergedCount = contributions.filter((c) => c.status === 'Merged').length;

  return (
    <section className="hero-section" id="top" aria-labelledby="hero-headline">
      <div className="hero-backdrop-grid" aria-hidden="true" />
      <div className="hero-ambient-glow" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.div
            className="hero-kicker"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          >
            <span className="kicker-dot" aria-hidden="true" />
            <span>GAURAV KUMAR THAKUR</span>
            <span className="kicker-sep" aria-hidden="true">
              //
            </span>
            <span className="kicker-cyan">SYSTEMS &amp; AI ENGINEERING</span>
          </motion.div>

          <h1
            id="hero-headline"
            className="hero-headline"
            aria-label="Engineering systems. Building intelligent products."
          >
            <span className="headline-clip">
              <motion.span
                className="headline-line"
                aria-hidden="true"
                initial={reduced ? false : { opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.08, ease: EASE_OUT_EXPO }}
              >
                Engineering <em>systems.</em>
              </motion.span>
            </span>
            <span className="headline-clip">
              <motion.span
                className="headline-line"
                aria-hidden="true"
                initial={reduced ? false : { opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.2, ease: EASE_OUT_EXPO }}
              >
                Building <span className="headline-accent">intelligent</span>
              </motion.span>
            </span>
            <span className="headline-clip">
              <motion.span
                className="headline-line"
                aria-hidden="true"
                initial={reduced ? false : { opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.31, ease: EASE_OUT_EXPO }}
              >
                products.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-positioning"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: EASE_OUT_EXPO }}
          >
            I&apos;m Gaurav — a Computer Science student and software engineer focused on backend
            systems, distributed architecture, AI-powered software, and reliable engineering from
            storage primitives up to real-time interfaces.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.52, ease: EASE_OUT_EXPO }}
          >
            <MagneticAnchor className="btn btn-lime" href="#projects">
              Explore Work <ArrowDownRight size={17} aria-hidden="true" />
            </MagneticAnchor>
            <MagneticButton
              className="btn btn-cyan"
              onClick={onOpenTerminal}
              aria-label="Open interactive portfolio terminal"
            >
              <Terminal size={16} aria-hidden="true" /> Interactive CLI
            </MagneticButton>
            <button
              type="button"
              className="btn btn-ghost btn-resume-blank"
              disabled
              aria-label="Resume (no file attached)"
              title="Resume link intentionally left blank"
            >
              <FileText size={16} aria-hidden="true" /> Resume
            </button>
            <MagneticAnchor className="btn btn-ghost" href="#contact">
              Let&apos;s Connect <ArrowUpRight size={16} aria-hidden="true" />
            </MagneticAnchor>
            <a
              className="btn btn-icon-ghost"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Gaurav's GitHub profile"
            >
              <Github size={17} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            className="identity-strip"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.62, ease: EASE_OUT_EXPO }}
          >
            <div className="identity-cell">
              <span className="identity-key">PRIMARY FOCUS</span>
              <strong>Backend · Distributed · AI Agents</strong>
            </div>
            <div className="identity-cell">
              <span className="identity-key">UPSTREAM OSS</span>
              <strong>{mergedCount} Merged PRs · K8s &amp; Apache Beam</strong>
            </div>
            <div className="identity-cell">
              <span className="identity-key">SYSTEMS BUILT</span>
              <strong>{projects.length} End-to-End Case Studies</strong>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-core-column"
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.22, ease: EASE_OUT_EXPO }}
        >
          <IntelligenceCore />
        </motion.div>
      </div>

      <div className="container hero-scroll-row">
        <a href="#identity" className="scroll-anchor">
          <span>EXPLORE ARCHITECTURE</span>
          <ArrowDownRight size={14} aria-hidden="true" />
        </a>
        <span className="hero-kbd-tip">
          TIP: PRESS <kbd>/</kbd> OR <kbd>⌘K</kbd> TO QUERY PORTFOLIO VIA CLI
        </span>
      </div>
    </section>
  );
}
