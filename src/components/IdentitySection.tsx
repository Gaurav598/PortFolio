import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { engineeringPillars, methodologyStages, profile } from '../data/portfolio';
import { Reveal, SectionHeading, SpotlightPanel } from './MotionPrimitives';

export function IdentitySection() {
  const reduced = useReducedMotion();
  const [selectedPillar, setSelectedPillar] = useState(0);
  const [selectedStage, setSelectedStage] = useState(0);

  const activePillar = engineeringPillars[selectedPillar] ?? engineeringPillars[0];
  const activeStage = methodologyStages[selectedStage] ?? methodologyStages[0];

  return (
    <section className="section identity-section" id="identity">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="01"
            label="THE ENGINEER BEHIND THE SYSTEMS"
            align="split"
            title={
              <>
                Curiosity backed by <em>systems rigor.</em>
              </>
            }
            intro="I build end-to-end software where concurrency, data isolation, real-time synchronization, and AI orchestration meet — and test that thinking upstream in Kubernetes and Apache Beam."
          />
        </Reveal>

        <div className="identity-editorial-grid">
          <Reveal className="identity-manifesto">
            <SpotlightPanel className="manifesto-panel">
              <div className="manifesto-tag">
                <Layers size={14} aria-hidden="true" />
                <span>ENGINEERING DOSSIER</span>
              </div>
              <blockquote className="manifesto-quote">
                Good software feels effortless on the surface because the{' '}
                <em>state boundaries, locks, and failure modes</em> underneath are explicit.
              </blockquote>
              <p className="manifesto-body">
                I&apos;m {profile.name}, pursuing a {profile.education.degree} at{' '}
                {profile.education.institution} ({profile.education.period}, CGPA{' '}
                {profile.education.cgpa}). Rather than stopping at toy demos, I build complete
                systems — from framework-free ReAct software agents and CRDT workspaces to
                distributed inventory engines and transactional mobile backends.
              </p>
              <p className="manifesto-body">
                During my Software Engineer Internship at FamilyShell LLP, I redesigned a production
                Family Tree module across FastAPI, MongoDB, Redis, and Flutter (BLoC) — cutting load
                latency from 4.7&nbsp;s to ~1&nbsp;s (~79%) while introducing per-tree workspace
                isolation, atomic bilateral transactions, and optimistic concurrency control.
              </p>
              <div className="manifesto-links">
                <a className="inline-link" href="#open-source">
                  Inspect upstream PRs <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a className="inline-link inline-link-cyan" href="#experience">
                  Read FamilyShell dossier <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </SpotlightPanel>
          </Reveal>

          <Reveal className="identity-pillars" delay={0.08}>
            <div className="pillar-selector" role="tablist" aria-label="Engineering focus areas">
              {engineeringPillars.map((pillar, index) => {
                const isSelected = index === selectedPillar;
                return (
                  <button
                    key={pillar.code}
                    type="button"
                    role="tab"
                    id={`pillar-tab-${pillar.code}`}
                    aria-selected={isSelected}
                    aria-controls={`pillar-panel-${pillar.code}`}
                    className={`pillar-tab ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setSelectedPillar(index)}
                  >
                    <span className="pillar-code">{pillar.code}</span>
                    <span className="pillar-name">{pillar.title}</span>
                  </button>
                );
              })}
            </div>

            <SpotlightPanel
              className="pillar-detail-card"
              role="tabpanel"
              id={`pillar-panel-${activePillar.code}`}
              aria-labelledby={`pillar-tab-${activePillar.code}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.code}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                >
                  <div className="pillar-detail-header">
                    <span className="pillar-detail-code">DISCIPLINE // {activePillar.code}</span>
                    <span className="pillar-proof">{activePillar.proof}</span>
                  </div>
                  <h3>{activePillar.title}</h3>
                  <p className="pillar-summary">{activePillar.summary}</p>
                  <ul className="pillar-points">
                    {activePillar.focusPoints.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </SpotlightPanel>
          </Reveal>
        </div>

        {/* Interactive Agentic-Inspired Engineering Methodology Pipeline */}
        <Reveal delay={0.12}>
          <SpotlightPanel className="methodology-shell">
            <div className="methodology-header">
              <div>
                <span className="methodology-eyebrow">
                  ENGINEERING METHODOLOGY // PROBLEM TO DEPLOYMENT
                </span>
                <h3>How I decompose and ship complex systems</h3>
              </div>
              <span className="methodology-note">
                Interactive workflow · Select any stage to inspect process
              </span>
            </div>

            <div
              className="methodology-track"
              role="tablist"
              aria-label="Engineering workflow stages"
            >
              {methodologyStages.map((stage, idx) => {
                const isActive = idx === selectedStage;
                const isCompleted = idx < selectedStage;
                return (
                  <div className="methodology-step-wrap" key={stage.step}>
                    <button
                      type="button"
                      role="tab"
                      id={`stage-tab-${stage.step}`}
                      aria-selected={isActive}
                      aria-controls={`stage-panel-${stage.step}`}
                      className={`methodology-node ${isActive ? 'is-active' : ''} ${
                        isCompleted ? 'is-passed' : ''
                      }`}
                      onClick={() => setSelectedStage(idx)}
                      onMouseEnter={() => setSelectedStage(idx)}
                    >
                      <span className="stage-index">{stage.step}</span>
                      <strong>{stage.name}</strong>
                      <small>{stage.tagline}</small>
                    </button>
                    {idx < methodologyStages.length - 1 && (
                      <span
                        className={`stage-connector ${isCompleted ? 'is-lit' : ''}`}
                        aria-hidden="true"
                      >
                        <ArrowRight size={14} />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div
              className="methodology-detail"
              role="tabpanel"
              id={`stage-panel-${activeStage.step}`}
              aria-labelledby={`stage-tab-${activeStage.step}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.step}
                  className="methodology-detail-inner"
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="methodology-detail-main">
                    <span className="stage-badge">
                      STAGE {activeStage.step} · {activeStage.name.toUpperCase()}
                    </span>
                    <p>{activeStage.detail}</p>
                  </div>
                  <div className="methodology-artifact">
                    <span>PRIMARY OUTPUT</span>
                    <strong>{activeStage.artifact}</strong>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </SpotlightPanel>
        </Reveal>
      </div>
    </section>
  );
}
