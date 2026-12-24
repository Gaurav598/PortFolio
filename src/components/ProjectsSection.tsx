import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, GitBranch, Layers, ShieldAlert, Wrench } from 'lucide-react';
import { projects, type Project } from '../data/portfolio';
import { Reveal, SectionHeading, SpotlightPanel } from './MotionPrimitives';
import { CodeCollabVisual, FlashFlowVisual, FluxVisual, NeuraSWEVisual } from './SystemVisuals';

type InspectorTab = 'overview' | 'architecture' | 'decisions' | 'tradeoff';

const inspectorTabs: { id: InspectorTab; label: string }[] = [
  { id: 'overview', label: 'Problem & Solution' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'decisions', label: 'Key Decisions' },
  { id: 'tradeoff', label: 'Trade-offs & Scope' },
];

function ProjectVisual({ id }: { id: Project['id'] }) {
  switch (id) {
    case 'neuraswe':
      return <NeuraSWEVisual />;
    case 'codecollab':
      return <CodeCollabVisual />;
    case 'flashflow':
      return <FlashFlowVisual />;
    case 'flux':
      return <FluxVisual />;
  }
}

function ProjectChapter({ project, index }: { project: Project; index: number }) {
  const reduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<InspectorTab>('overview');
  const reversed = index % 2 === 1;

  return (
    <Reveal>
      <SpotlightPanel
        className={`case-study-chapter chapter-${project.id} ${reversed ? 'is-reversed' : ''}`}
        id={`project-${project.id}`}
      >
        <div className="chapter-topline">
          <div className="chapter-id-group">
            <span className="chapter-num">{project.number}</span>
            <span className="chapter-cat">{project.category}</span>
            {project.note && <span className="chapter-note">{project.note}</span>}
          </div>
          <a
            className="chapter-repo-pill"
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitBranch size={13} aria-hidden="true" />
            <span>SOURCE REPOSITORY</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        <div className="chapter-body">
          <div className="chapter-narrative">
            <div className="chapter-heading">
              <h3>{project.name}</h3>
              <p className="chapter-eyebrow">{project.eyebrow}</p>
            </div>

            <p className="chapter-summary">{project.summary}</p>

            <div className="chapter-capabilities" aria-label={`${project.name} key capabilities`}>
              {project.capabilities.map((cap) => (
                <span key={cap} className="capability-chip">
                  <Check size={12} aria-hidden="true" />
                  {cap}
                </span>
              ))}
            </div>

            {/* Interactive Deep Architecture Inspector */}
            <div className="inspector-box">
              <div
                className="inspector-tabs"
                role="tablist"
                aria-label={`${project.name} technical breakdown`}
              >
                {inspectorTabs.map((tab) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      className={`inspector-tab ${isSelected ? 'is-active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="inspector-content" role="tabpanel">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    {activeTab === 'overview' && (
                      <div className="inspector-overview">
                        <div className="inspector-block">
                          <span className="inspector-label">THE PROBLEM</span>
                          <p>{project.problem}</p>
                        </div>
                        <div className="inspector-block">
                          <span className="inspector-label">IMPLEMENTATION</span>
                          <p>{project.solution}</p>
                        </div>
                      </div>
                    )}

                    {activeTab === 'architecture' && (
                      <div className="inspector-list-wrap">
                        <span className="inspector-label">
                          <Layers size={13} aria-hidden="true" /> SYSTEM DATA &amp; CONTROL FLOW
                        </span>
                        <ol className="inspector-ordered">
                          {project.architecture.map((line, i) => (
                            <li key={line}>
                              <span className="step-num">0{i + 1}</span>
                              <span>{line}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {activeTab === 'decisions' && (
                      <div className="inspector-list-wrap">
                        <span className="inspector-label">
                          <Wrench size={13} aria-hidden="true" /> ENGINEERING DECISIONS
                        </span>
                        <ul className="inspector-bullets">
                          {project.decisions.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {activeTab === 'tradeoff' && (
                      <div className="inspector-tradeoff">
                        <div className="inspector-block">
                          <span className="inspector-label label-warn">
                            <ShieldAlert size={13} aria-hidden="true" /> EXPLICIT TRADE-OFFS
                          </span>
                          <p>{project.tradeoff}</p>
                        </div>
                        <div className="inspector-block">
                          <span className="inspector-label">VERIFIED REPOSITORY SCOPE</span>
                          <p>{project.result}</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="chapter-footer">
              <div className="stack-tags">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="chapter-links">
                <a
                  className="btn btn-lime btn-sm"
                  href={project.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Inspect Repository <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                {project.demo && (
                  <a
                    className="btn btn-ghost btn-sm"
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="chapter-visual">
            <ProjectVisual id={project.id} />
          </div>
        </div>
      </SpotlightPanel>
    </Reveal>
  );
}

export function ProjectsSection() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="02"
            label="SELECTED SYSTEMS"
            align="split"
            title={
              <>
                Product case studies built to show <em>how</em> they work.
              </>
            }
            intro="Four verified engineering systems across AI agents, real-time collaboration, distributed contention, and mobility. Inspect each system's architecture, decisions, and documented trade-offs."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="system-index-rail" aria-label="Jump to project case study">
            {projects.map((p) => (
              <a key={p.id} href={`#project-${p.id}`} className="system-index-chip">
                <span className="chip-num">{p.number}</span>
                <strong>{p.name}</strong>
                <small>{p.category}</small>
              </a>
            ))}
          </div>
        </Reveal>

        <div className="chapters-stack">
          {projects.map((project, index) => (
            <ProjectChapter key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
