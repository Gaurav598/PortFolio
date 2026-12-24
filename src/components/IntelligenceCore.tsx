import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { intelligenceNodes, type IntelligenceNode } from '../data/portfolio';
import { SpotlightPanel } from './MotionPrimitives';

const CENTER = 240;
const ORBIT_RADIUS = 148;

function getNodeCoords(angleDeg: number, radius = ORBIT_RADIUS) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER + radius * Math.sin(rad),
  };
}

export function IntelligenceCore() {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(intelligenceNodes[0].id);
  const [userInteracted, setUserInteracted] = useState(false);

  useEffect(() => {
    if (reduced || userInteracted) return;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = intelligenceNodes.findIndex((n) => n.id === prev);
        return intelligenceNodes[(idx + 1) % intelligenceNodes.length].id;
      });
    }, 4200);
    return () => window.clearInterval(timer);
  }, [reduced, userInteracted]);

  const activeNode: IntelligenceNode =
    intelligenceNodes.find((n) => n.id === activeId) ?? intelligenceNodes[0];

  const handleSelect = (id: string) => {
    setUserInteracted(true);
    setActiveId(id);
  };

  return (
    <SpotlightPanel
      className="core-shell"
      aria-label="The Intelligence Core — interactive engineering discipline graph"
    >
      <div className="core-header">
        <div className="core-title">
          <span className="core-pulse-dot" aria-hidden="true" />
          <span>THE INTELLIGENCE CORE</span>
        </div>
        <span className="core-meta">6 DISCIPLINES · INTERACTIVE</span>
      </div>

      <div className="core-stage">
        <svg
          className="core-svg"
          viewBox="0 0 480 480"
          role="img"
          aria-label="Central intelligence core connected to six engineering disciplines: Backend Engineering, Distributed Systems, AI Engineering, Cloud Infrastructure, Full-Stack Development, and Open Source"
        >
          <defs>
            <radialGradient id="core-ambient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(198, 255, 77, 0.22)" />
              <stop offset="45%" stopColor="rgba(85, 217, 245, 0.08)" />
              <stop offset="100%" stopColor="rgba(8, 10, 12, 0)" />
            </radialGradient>
            <linearGradient id="edge-lime" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C6FF4D" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#55D9F5" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="edge-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#55D9F5" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#C6FF4D" stopOpacity="0.55" />
            </linearGradient>
          </defs>

          <circle cx={CENTER} cy={CENTER} r="196" fill="url(#core-ambient)" />

          {/* Architectural reference rings */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r="208"
            fill="none"
            stroke="rgba(166, 176, 186, 0.1)"
            strokeDasharray="2 8"
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r={ORBIT_RADIUS}
            fill="none"
            stroke="rgba(166, 176, 186, 0.16)"
            strokeWidth="1"
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r="102"
            fill="none"
            stroke="rgba(85, 217, 245, 0.18)"
            strokeDasharray="4 6"
            className={reduced ? '' : 'core-ring-spin'}
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r="68"
            fill="rgba(16, 20, 24, 0.92)"
            stroke="rgba(198, 255, 77, 0.45)"
            strokeWidth="1.25"
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r="52"
            fill="rgba(8, 10, 12, 0.95)"
            stroke="rgba(85, 217, 245, 0.25)"
            strokeWidth="1"
          />

          {/* Hexagon outer peer mesh */}
          <polygon
            points={intelligenceNodes
              .map((n) => {
                const p = getNodeCoords(n.angle);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
              })
              .join(' ')}
            fill="none"
            stroke="rgba(166, 176, 186, 0.13)"
            strokeWidth="1"
          />

          {/* Radial spokes and active pulse trails */}
          {intelligenceNodes.map((node) => {
            const pos = getNodeCoords(node.angle);
            const isActive = node.id === activeNode.id;
            const pathId = `core-spoke-${node.id}`;
            const pathD = `M ${CENTER} ${CENTER} L ${pos.x.toFixed(1)} ${pos.y.toFixed(1)}`;

            return (
              <g key={node.id}>
                <path
                  id={pathId}
                  d={pathD}
                  stroke={
                    isActive
                      ? node.tone === 'lime'
                        ? 'url(#edge-lime)'
                        : 'url(#edge-cyan)'
                      : 'rgba(166, 176, 186, 0.18)'
                  }
                  strokeWidth={isActive ? 2 : 1}
                  strokeDasharray={isActive ? undefined : '3 5'}
                  fill="none"
                />
                {isActive && !reduced && (
                  <circle r="3.5" fill={node.tone === 'lime' ? '#C6FF4D' : '#55D9F5'}>
                    <animateMotion dur="1.8s" repeatCount="indefinite" path={pathD} />
                  </circle>
                )}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={isActive ? 9 : 5.5}
                  fill={isActive ? (node.tone === 'lime' ? '#C6FF4D' : '#55D9F5') : '#171D22'}
                  stroke={
                    isActive
                      ? node.tone === 'lime'
                        ? '#C6FF4D'
                        : '#55D9F5'
                      : 'rgba(166, 176, 186, 0.45)'
                  }
                  strokeWidth={isActive ? 2 : 1.2}
                />
              </g>
            );
          })}

          {/* Crosshair ticks */}
          <line x1={CENTER} y1="16" x2={CENTER} y2="30" stroke="rgba(198, 255, 77, 0.35)" />
          <line x1={CENTER} y1="450" x2={CENTER} y2="464" stroke="rgba(198, 255, 77, 0.35)" />
          <line x1="16" y1={CENTER} x2="30" y2={CENTER} stroke="rgba(85, 217, 245, 0.35)" />
          <line x1="450" y1={CENTER} x2="464" y2={CENTER} stroke="rgba(85, 217, 245, 0.35)" />
        </svg>

        {/* Central Core Identity Badge */}
        <div className="core-center-hub" aria-hidden="true">
          <span className="core-hub-label">CORE</span>
          <strong className="core-hub-mark">
            G<span>//</span>
          </strong>
          <small>{activeNode.code}</small>
        </div>

        {/* Interactive Node Buttons positioned safely inside container bounds */}
        {intelligenceNodes.map((node) => {
          const pos = getNodeCoords(node.angle, 174);
          const leftPct = Math.min(82, Math.max(18, (pos.x / 480) * 100));
          const topPct = Math.min(91, Math.max(9, (pos.y / 480) * 100));
          const isActive = node.id === activeNode.id;

          return (
            <button
              key={node.id}
              type="button"
              className={`core-node-btn tone-${node.tone} ${isActive ? 'is-active' : ''}`}
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              onMouseEnter={() => handleSelect(node.id)}
              onFocus={() => handleSelect(node.id)}
              onClick={() => handleSelect(node.id)}
              aria-pressed={isActive}
            >
              <span className="core-node-code">{node.code}</span>
              <span className="core-node-name">{node.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Integrated Active Node Telemetry Readout */}
      <div className="core-readout" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            <div className="core-readout-top">
              <span className={`readout-badge tone-${activeNode.tone}`}>
                {activeNode.code} · {activeNode.label}
              </span>
              <a className="readout-jump" href={activeNode.targetSection}>
                Inspect <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
            <p className="core-readout-desc">{activeNode.description}</p>
            <div className="core-readout-anchors">
              {activeNode.anchors.map((anchor) => (
                <span key={anchor}>{anchor}</span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </SpotlightPanel>
  );
}
