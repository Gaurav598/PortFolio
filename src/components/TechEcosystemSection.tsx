import { useState, type ReactNode } from 'react';
import { BrainCircuit, Cloud, Code2, Cpu, Database, LayoutGrid, Server } from 'lucide-react';
import { techEcosystem } from '../data/portfolio';
import { Reveal, SectionHeading, SpotlightPanel } from './MotionPrimitives';

const domainIcons: Record<string, ReactNode> = {
  languages: <Code2 size={17} aria-hidden="true" />,
  backend: <Server size={17} aria-hidden="true" />,
  frontend: <LayoutGrid size={17} aria-hidden="true" />,
  databases: <Database size={17} aria-hidden="true" />,
  cloud: <Cloud size={17} aria-hidden="true" />,
  ai: <BrainCircuit size={17} aria-hidden="true" />,
  tools: <Cpu size={17} aria-hidden="true" />,
};

export function TechEcosystemSection() {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');

  const visibleDomains =
    selectedDomain === 'all'
      ? techEcosystem
      : techEcosystem.filter((domain) => domain.id === selectedDomain);

  return (
    <section className="section stack-section" id="stack">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="03"
            label="TECHNICAL ECOSYSTEM"
            align="split"
            title={
              <>
                A stack shaped by <em>real systems.</em>
              </>
            }
            intro="Organized by engineering domain and mapped directly to the projects, internship work, and upstream repositories where each technology is used. No proficiency bars or inflated claims."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="ecosystem-filters" role="tablist" aria-label="Filter technical domains">
            <button
              type="button"
              role="tab"
              aria-selected={selectedDomain === 'all'}
              className={`filter-pill ${selectedDomain === 'all' ? 'is-active' : ''}`}
              onClick={() => setSelectedDomain('all')}
            >
              All Domains ({techEcosystem.length})
            </button>
            {techEcosystem.map((domain) => (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={selectedDomain === domain.id}
                className={`filter-pill ${selectedDomain === domain.id ? 'is-active' : ''}`}
                onClick={() => setSelectedDomain(domain.id)}
              >
                <span>{domain.code}</span>
                {domain.title}
              </button>
            ))}
          </div>
        </Reveal>

        <div className={`ecosystem-grid ${selectedDomain !== 'all' ? 'is-focused' : ''}`}>
          {visibleDomains.map((domain, idx) => (
            <Reveal key={domain.id} delay={idx * 0.04}>
              <SpotlightPanel className="ecosystem-module">
                <div className="module-head">
                  <div className="module-icon">{domainIcons[domain.id]}</div>
                  <div className="module-meta">
                    <span className="module-code">DOMAIN // {domain.code}</span>
                    <h3>{domain.title}</h3>
                  </div>
                </div>
                <p className="module-subtitle">{domain.subtitle}</p>
                <div className="module-tags">
                  {domain.items.map((item) => (
                    <span key={item} className="module-tag">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="module-proof">
                  <span>USED IN</span>
                  <p>{domain.appliedIn.join(' · ')}</p>
                </div>
              </SpotlightPanel>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
