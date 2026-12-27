import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const neuraTools = [
  { id: 'rag', label: 'AST RAG Search', detail: 'Python AST chunking → ChromaDB vector lookup' },
  { id: 'edit', label: 'File Patch', detail: 'Scoped file inspection & source editing tools' },
  {
    id: 'docker',
    label: 'Docker Sandbox',
    detail: 'Resource-limited isolated execution container',
  },
  { id: 'test', label: 'Test Runner', detail: 'Automated suite verification inside sandbox' },
  { id: 'pr', label: 'GitHub / Jira PR', detail: 'Webhook intake → branch diff & pull request' },
];

export function NeuraSWEVisual() {
  const reduced = useReducedMotion();
  const [activeTool, setActiveTool] = useState(0);

  return (
    <div
      className="blueprint-frame visual-neuraswe"
      role="region"
      aria-label="NeuraSWE architecture diagram: GitHub and Jira webhooks feed Redis/arq queue into a framework-free ReAct loop with 10 tools, ChromaDB AST RAG, Docker execution sandbox, and Socket.IO streaming"
    >
      <div className="blueprint-bar">
        <div className="bar-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="bar-title">NEURASWE // REACT AGENT TOPOLOGY</span>
        <span className="bar-tag tag-cyan">10 TOOLS · NO FRAMEWORK</span>
      </div>

      <div className="ns-canvas">
        <div className="ns-intake-row">
          <div className="ns-chip">
            <small>WEBHOOK</small>
            <strong>GitHub Issue</strong>
          </div>
          <span className="ns-link-line" aria-hidden="true" />
          <div className="ns-chip ns-chip-queue">
            <small>JOB QUEUE</small>
            <strong>Redis / arq</strong>
          </div>
          <span className="ns-link-line" aria-hidden="true" />
          <div className="ns-chip">
            <small>WEBHOOK</small>
            <strong>Jira Ticket</strong>
          </div>
        </div>

        <div className="ns-orchestrator">
          <div className="ns-loop-head">
            <span className={`ns-pulse ${reduced ? '' : 'is-animated'}`} aria-hidden="true" />
            <strong>ReAct Loop (No LangChain)</strong>
            <small>Gemini · Groq · OpenRouter · Ollama</small>
          </div>
          <div className="ns-tool-grid" role="list" aria-label="NeuraSWE core tools">
            {neuraTools.map((tool, index) => (
              <button
                key={tool.id}
                type="button"
                className={`ns-tool-btn ${activeTool === index ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveTool(index)}
                onFocus={() => setActiveTool(index)}
                onClick={() => setActiveTool(index)}
              >
                <span className="ns-tool-idx">0{index + 1}</span>
                <span>{tool.label}</span>
              </button>
            ))}
          </div>
          <div className="ns-tool-readout" aria-live="polite">
            <span className="readout-prefix">TOOL_SPEC &gt;</span>
            <span>{neuraTools[activeTool].detail}</span>
          </div>
        </div>

        <div className="ns-footer-row">
          <div className="ns-sandbox-pill">
            <small>TEST GATE · 100+ PYTEST</small>
            <strong>Docker Sandbox → PR</strong>
          </div>
          <div className="ns-stream-pill">
            <small>RESILIENCE · STREAM</small>
            <strong>429 Cooldown · Socket.IO</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CodeCollabVisual() {
  const reduced = useReducedMotion();

  return (
    <div
      className="blueprint-frame visual-codecollab"
      role="img"
      aria-label="CollabCode collaborative editor schematic: Monaco Editor bound to Yjs CRDT syncing via Node.js WebSocket and Redis Pub/Sub alongside Spring Boot API, MongoDB, and WebRTC media"
    >
      <div className="blueprint-bar">
        <div className="bar-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="bar-title">COLLABCODE // CRDT WORKSPACE</span>
        <span className="bar-tag tag-lime">YJS · WEBRTC · AI DIFF</span>
      </div>

      <div className="cc-workbench">
        <aside className="cc-sidebar" aria-hidden="true">
          <span className="cc-side-head">EXPLORER</span>
          <div className="cc-tree-item is-folder">▾ src/collab</div>
          <div className="cc-tree-item is-active">◈ crdt-sync.ts</div>
          <div className="cc-tree-item">◈ presence.ts</div>
          <div className="cc-tree-item">◈ webrtc-peer.ts</div>
          <div className="cc-presence-box">
            <span className="cc-side-head">SESSION</span>
            <div className="cc-avatars">
              <span className="cc-avatar av-lime">G</span>
              <span className="cc-avatar av-cyan">A</span>
              <span className="cc-avatar av-silver">R</span>
            </div>
            <small>3 cursors synced</small>
          </div>
        </aside>

        <div className="cc-editor" aria-hidden="true">
          <div className="cc-tabs">
            <span className="cc-tab is-open">crdt-sync.ts</span>
            <span className="cc-tab">room-rbac.java</span>
          </div>
          <div className="cc-code">
            <p>
              <b>01</b> <i className="tok-kw">const</i> doc = <i className="tok-kw">new</i>{' '}
              <i className="tok-fn">Y.Doc</i>();
            </p>
            <p>
              <b>02</b> <i className="tok-kw">const</i> provider ={' '}
              <i className="tok-fn">connectSyncNode</i>(roomId, {'{'}
            </p>
            <p className="cc-line-highlight">
              <b>03</b> &nbsp;&nbsp;fanout: <i className="tok-str">&apos;redis-pubsub&apos;</i>,
              <span className={`cc-cursor cur-lime ${reduced ? '' : 'is-animated'}`}>G</span>
            </p>
            <p>
              <b>04</b> &nbsp;&nbsp;media: <i className="tok-str">&apos;webrtc-mesh&apos;</i>,
            </p>
            <p>
              <b>05</b> &nbsp;&nbsp;domainApi: <i className="tok-str">&apos;spring-boot&apos;</i>,
              <span className={`cc-cursor cur-cyan ${reduced ? '' : 'is-animated'}`}>A</span>
            </p>
            <p>
              <b>06</b> {'}'});
            </p>
            <p>
              <b>07</b> <i className="tok-fn">bindMonaco</i>(editor, doc.
              <i className="tok-fn">getText</i>(<i className="tok-str">&apos;code&apos;</i>));
            </p>
          </div>
        </div>
      </div>

      <div className="cc-plane-strip" aria-hidden="true">
        <div>
          <small>EDIT PLANE</small>
          <strong>Monaco + Yjs → Node WS ↔ Redis Pub/Sub</strong>
        </div>
        <div>
          <small>DOMAIN &amp; EXEC PLANE</small>
          <strong>Spring Boot · OAuth2 · Redis 30 req/min</strong>
        </div>
      </div>
    </div>
  );
}

export function FlashFlowVisual() {
  const reduced = useReducedMotion();

  return (
    <div
      className="blueprint-frame visual-flashflow"
      role="img"
      aria-label="FlashFlow distributed topology: NGINX Ingress routes to Express API Gateway with JWT verification, then Auth Service and Order Service; Order calls Stock Service backed by Redis DECRBY and persists to MongoDB with Kubernetes HPA"
    >
      <div className="blueprint-bar">
        <div className="bar-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="bar-title">FLASHFLOW // SERVICE TOPOLOGY</span>
        <span className="bar-tag tag-lime">4 SERVICES · K8S HPA</span>
      </div>

      <div className="ff-canvas">
        <div className="ff-tier ff-tier-ingress">
          <div className="ff-box ff-box-edge">
            <small>01 // EDGE ROUTING</small>
            <strong>NGINX Ingress → API Gateway</strong>
            <span>Express · Edge JWT Verification</span>
          </div>
        </div>

        <svg className="ff-wires" viewBox="0 0 400 44" aria-hidden="true">
          <path
            d="M200 0 V18 H100 V44"
            fill="none"
            stroke="rgba(166,176,186,0.35)"
            strokeWidth="1.4"
          />
          <path
            id="ff-order-wire"
            d="M200 0 V18 H300 V44"
            fill="none"
            stroke="#C6FF4D"
            strokeWidth="1.6"
          />
          {!reduced && (
            <circle r="3" fill="#C6FF4D">
              <animateMotion dur="1.7s" repeatCount="indefinite" path="M200 0 V18 H300 V44" />
            </circle>
          )}
        </svg>

        <div className="ff-tier ff-tier-services">
          <div className="ff-box">
            <small>02 // IDENTITY</small>
            <strong>Auth Service</strong>
            <span>MongoDB · Users</span>
          </div>
          <div className="ff-box ff-box-active">
            <small>03 // CHECKOUT</small>
            <strong>Order Service</strong>
            <span>MongoDB · Orders</span>
          </div>
        </div>

        <svg className="ff-wires ff-wires-short" viewBox="0 0 400 36" aria-hidden="true">
          <path
            d="M300 0 V18 H200 V36"
            fill="none"
            stroke="#55D9F5"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
          {!reduced && (
            <circle r="3" fill="#55D9F5">
              <animateMotion dur="1.6s" repeatCount="indefinite" path="M300 0 V18 H200 V36" />
            </circle>
          )}
        </svg>

        <div className="ff-tier ff-tier-stock">
          <div className="ff-box ff-box-redis">
            <div>
              <small>04 // INVENTORY CONTENTION</small>
              <strong>Stock Service · Redis DECRBY / INCRBY</strong>
              <span>Atomic reservation + INCRBY correction rejecting over-subscription</span>
            </div>
            <div className="ff-k8s-pills">
              <span>CPU HPA</span>
              <span>k6 LOAD</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FluxVisual() {
  const reduced = useReducedMotion();

  return (
    <div
      className="blueprint-frame visual-flux"
      role="img"
      aria-label="Flux mobility platform diagram: route geometry from pickup A to dropoff B, competing rider bids serialized through PostgreSQL PESSIMISTIC_WRITE row locking, delivered over STOMP and FCM"
    >
      <div className="blueprint-bar">
        <div className="bar-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="bar-title">FLUX // ROUTE &amp; BID SERIALIZATION</span>
        <span className="bar-tag tag-cyan">80+ ENDPOINTS · EC2</span>
      </div>

      <div className="fx-map-stage">
        <svg className="fx-map-svg" viewBox="0 0 460 230" aria-hidden="true">
          <defs>
            <linearGradient id="fx-route-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C6FF4D" />
              <stop offset="100%" stopColor="#55D9F5" />
            </linearGradient>
          </defs>

          {/* Urban topographic grid lines */}
          <path
            d="M0 58 H460 M0 116 H460 M0 174 H460 M92 0 V230 M184 0 V230 M276 0 V230 M368 0 V230"
            stroke="rgba(166, 176, 186, 0.08)"
            strokeWidth="1"
          />
          <path
            d="M28 192 L162 44 L318 96 L432 28"
            fill="none"
            stroke="rgba(166, 176, 186, 0.14)"
            strokeWidth="1"
            strokeDasharray="3 6"
          />

          {/* Primary ride route curve */}
          <path
            id="fx-main-route"
            d="M 64 172 C 138 164, 152 68, 246 84 C 314 96, 336 52, 396 58"
            fill="none"
            stroke="url(#fx-route-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {!reduced && (
            <circle r="4.5" fill="#C6FF4D">
              <animateMotion
                dur="3.4s"
                repeatCount="indefinite"
                path="M 64 172 C 138 164, 152 68, 246 84 C 314 96, 336 52, 396 58"
              />
            </circle>
          )}

          {/* Competing rider vectors converging toward pickup */}
          <path
            d="M 142 204 L 64 172"
            stroke="rgba(85, 217, 245, 0.45)"
            strokeDasharray="3 4"
            strokeWidth="1.2"
          />
          <path
            d="M 118 96 L 64 172"
            stroke="rgba(85, 217, 245, 0.45)"
            strokeDasharray="3 4"
            strokeWidth="1.2"
          />

          {/* Pickup & Dropoff markers */}
          <circle cx="64" cy="172" r="14" fill="rgba(198, 255, 77, 0.14)" stroke="#C6FF4D" />
          <circle cx="64" cy="172" r="4.5" fill="#C6FF4D" />

          <circle cx="396" cy="58" r="14" fill="rgba(85, 217, 245, 0.14)" stroke="#55D9F5" />
          <circle cx="396" cy="58" r="4.5" fill="#55D9F5" />

          {/* Rider nodes */}
          <circle cx="142" cy="204" r="4" fill="#55D9F5" />
          <circle cx="118" cy="96" r="4" fill="#55D9F5" />
        </svg>

        <div className="fx-lock-card">
          <span className="fx-lock-tag">TRANSACTIONAL GATE</span>
          <strong>PESSIMISTIC_WRITE</strong>
          <small>Serializes competing rider bid acceptance in PostgreSQL</small>
        </div>
      </div>

      <div className="fx-pipeline-strip" aria-hidden="true">
        <span>01 OTP + JWT</span>
        <i>→</i>
        <span>02 BID STREAM</span>
        <i>→</i>
        <span>03 ROW LOCK</span>
        <i>→</i>
        <span>04 STOMP / FCM</span>
      </div>
    </div>
  );
}
