import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, GitMerge, GitPullRequest } from 'lucide-react';
import { contributions, profile, type Contribution } from '../data/portfolio';
import { EASE_OUT_EXPO, Reveal, SectionHeading, SpotlightPanel } from './MotionPrimitives';

type EcosystemFilter = 'All' | 'Kubernetes' | 'Apache Beam';

function ContributionRow({ item, index }: { item: Contribution; index: number }) {
  const reduced = useReducedMotion();
  const isMerged = item.status === 'Merged';

  return (
    <motion.a
      className={`oss-timeline-item ${isMerged ? 'is-merged' : 'is-open'}`}
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.04, ease: EASE_OUT_EXPO }}
    >
      <div className="oss-spine-node" aria-hidden="true">
        <span className={`spine-dot ${isMerged ? 'dot-merged' : 'dot-open'}`} />
      </div>

      <div className="oss-card-body">
        <div className="oss-card-top">
          <div className="oss-repo-id">
            <span className="oss-repo-name">{item.repo}</span>
            <span className="oss-pr-num">#{item.number}</span>
          </div>
          <div className="oss-badges">
            <span className={`oss-lang lang-${item.lang.toLowerCase()}`}>{item.lang}</span>
            <span className={`oss-status ${isMerged ? 'status-merged' : 'status-open'}`}>
              {isMerged ? (
                <GitMerge size={12} aria-hidden="true" />
              ) : (
                <GitPullRequest size={12} aria-hidden="true" />
              )}
              {item.status.toUpperCase()}
            </span>
          </div>
        </div>

        <h3 className="oss-title">
          <span>{item.title}</span>
          <ArrowUpRight size={17} aria-hidden="true" className="oss-arrow" />
        </h3>
        <p className="oss-detail">{item.detail}</p>
      </div>
    </motion.a>
  );
}

export function OpenSourceSection() {
  const [filter, setFilter] = useState<EcosystemFilter>('All');

  const mergedCount = contributions.filter((c) => c.status === 'Merged').length;
  const openCount = contributions.filter((c) => c.status === 'Open').length;
  const uniqueRepos = new Set(contributions.map((c) => c.repo)).size;
  const k8sCount = contributions.filter((c) => c.ecosystem === 'Kubernetes').length;
  const beamCount = contributions.filter((c) => c.ecosystem === 'Apache Beam').length;

  const filtered =
    filter === 'All' ? contributions : contributions.filter((c) => c.ecosystem === filter);

  return (
    <section className="section oss-section" id="open-source">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="04"
            label="UPSTREAM OPEN SOURCE"
            align="split"
            title={
              <>
                Shipping code into <em>upstream infrastructure.</em>
              </>
            }
            intro="Verified pull requests contributed to Kubernetes and Apache Beam — spanning Go connection rotation, DRA recovery, Dask runner streaming, Python typehints, and BigQuery I/O reliability."
          />
        </Reveal>

        <div className="oss-grid">
          <Reveal className="oss-sidebar">
            <SpotlightPanel className="oss-summary-panel">
              <div className="oss-summary-head">
                <span className="oss-pulse-led" aria-hidden="true" />
                <span>UPSTREAM TELEMETRY</span>
              </div>

              <div className="oss-metrics">
                <div className="oss-metric">
                  <strong>{mergedCount}</strong>
                  <span>PRs Merged</span>
                </div>
                {openCount > 0 && (
                  <div className="oss-metric">
                    <strong>{openCount}</strong>
                    <span>Open PRs</span>
                  </div>
                )}
                <div className="oss-metric">
                  <strong>{uniqueRepos}</strong>
                  <span>Repositories</span>
                </div>
                <div className="oss-metric">
                  <strong>2</strong>
                  <span>CNCF / ASF Projects</span>
                </div>
              </div>

              <p className="oss-summary-copy">
                Working upstream means navigating unfamiliar codebases, writing race and cluster
                regression tests, and refining implementations under maintainer review.
              </p>

              <div className="oss-verified-note">
                Status checked against linked GitHub PRs · November 2026
              </div>

              <a
                className="btn btn-ghost btn-sm oss-github-btn"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore GitHub Profile <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </SpotlightPanel>
          </Reveal>

          <div className="oss-timeline-column">
            <div
              className="oss-filter-bar"
              role="tablist"
              aria-label="Filter open-source ecosystem"
            >
              {(
                [
                  ['All', `All Upstream (${contributions.length})`],
                  ['Kubernetes', `Kubernetes (${k8sCount})`],
                  ['Apache Beam', `Apache Beam (${beamCount})`],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={filter === value}
                  className={`filter-pill ${filter === value ? 'is-active' : ''}`}
                  onClick={() => setFilter(value)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="oss-timeline-list">
              {filtered.map((item, idx) => (
                <ContributionRow key={item.url} item={item} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
