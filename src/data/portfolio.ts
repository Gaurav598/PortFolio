export type Project = {
  id: 'neuraswe' | 'codecollab' | 'flashflow' | 'flux';
  number: string;
  name: string;
  category: string;
  eyebrow: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string[];
  decisions: string[];
  capabilities: string[];
  tradeoff: string;
  result: string;
  stack: string[];
  repository: string;
  demo?: string;
  note?: string;
};

export type Contribution = {
  repo: string;
  ecosystem: 'Kubernetes' | 'Apache Beam';
  number: number;
  title: string;
  detail: string;
  lang: string;
  status: 'Merged' | 'Open';
  url: string;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: {
    area: string;
    detail: string;
  }[];
  stack: string[];
};

export type Achievement = {
  title: string;
  detail: string;
  category: string;
  url?: string;
};

export type IntelligenceNode = {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  angle: number;
  tone: 'lime' | 'cyan';
  description: string;
  anchors: string[];
  targetSection: string;
};

export type EngineeringPillar = {
  code: string;
  title: string;
  summary: string;
  focusPoints: string[];
  proof: string;
};

export type MethodologyStage = {
  step: string;
  name: string;
  tagline: string;
  detail: string;
  artifact: string;
};

export type TechDomain = {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  items: string[];
  appliedIn: string[];
};

export const profile = {
  name: 'Gaurav Kumar Thakur',
  shortName: 'Gaurav',
  handle: 'Gaurav598',
  location: 'Ambala, Haryana, India',
  role: 'Software Engineering Student & Systems Builder',
  email: 'gr598895@gmail.com',
  github: 'https://github.com/Gaurav598',
  linkedin: 'https://www.linkedin.com/in/gaurav-thakur-193619321/',
  leetcode: 'https://leetcode.com/u/Gaurav598',
  education: {
    degree: 'B.Tech, Computer Science and Engineering',
    institution: 'Maharishi Markandeshwar (Deemed to be) University',
    location: 'Ambala, Haryana',
    period: 'Aug 2024 – Expected May 2028',
    cgpa: '7.53 / 10',
  },
};

export const intelligenceNodes: IntelligenceNode[] = [
  {
    id: 'backend',
    code: 'N-01',
    label: 'Backend Engineering',
    shortLabel: 'Backend',
    angle: -90,
    tone: 'lime',
    description:
      'Transactional APIs, concurrency control, data isolation, and domain boundaries across Spring Boot, FastAPI, and Node.js.',
    anchors: ['FamilyShell LLP', 'CollabCode', 'Flux API'],
    targetSection: '#experience',
  },
  {
    id: 'distributed',
    code: 'N-02',
    label: 'Distributed Systems',
    shortLabel: 'Distributed',
    angle: -30,
    tone: 'cyan',
    description:
      'Service decomposition, Yjs CRDT synchronization, atomic Redis Lua reservations at 15k+ RPS, single-use sync tickets, and explicit failure reasoning.',
    anchors: ['FlashFlow', 'CollabCode', 'Apache Beam'],
    targetSection: '#projects',
  },
  {
    id: 'ai',
    code: 'N-03',
    label: 'AI Engineering',
    shortLabel: 'AI Systems',
    angle: 30,
    tone: 'lime',
    description:
      'Framework-free ReAct agent loops (no LangChain), Python AST-chunked ChromaDB RAG, multi-LLM failover with key rotation & 429 cooldown, and Docker sandboxes.',
    anchors: ['NeuraSWE', 'Agentic AI Certified'],
    targetSection: '#projects',
  },
  {
    id: 'cloud',
    code: 'N-04',
    label: 'Cloud Infrastructure',
    shortLabel: 'Cloud Infra',
    angle: 90,
    tone: 'cyan',
    description:
      'Docker & Docker Compose, Kubernetes Deployments, NGINX Ingress, CPU-based HPAs, AWS EC2 pipelines, GitHub Actions CI/CD, and k6 load tests.',
    anchors: ['FlashFlow K8s', 'OCI Architect', 'GitHub Actions'],
    targetSection: '#stack',
  },
  {
    id: 'fullstack',
    code: 'N-05',
    label: 'Full-Stack Development',
    shortLabel: 'Full-Stack',
    angle: 150,
    tone: 'lime',
    description:
      'End-to-end clients in React, Next.js, React Native, and Flutter (BLoC) paired with Monaco Editor, WebSockets, STOMP, and WebRTC.',
    anchors: ['CollabCode IDE', 'FamilyShell BLoC', 'Flux Mobile'],
    targetSection: '#projects',
  },
  {
    id: 'opensource',
    code: 'N-06',
    label: 'Open Source',
    shortLabel: 'Open Source',
    angle: 210,
    tone: 'cyan',
    description:
      'Seven merged upstream pull requests across Kubernetes (Go) and Apache Beam (Python/Dask), shaped through maintainer review and race/cluster testing.',
    anchors: ['kubernetes/client-go', 'apache/beam', 'DRA Driver'],
    targetSection: '#open-source',
  },
];

export const engineeringPillars: EngineeringPillar[] = [
  {
    code: '01',
    title: 'Systems Over Surface',
    summary:
      'I learn by building complete systems from storage primitives up to client interaction — focusing on state invariants, failure paths, and clean contracts.',
    focusPoints: [
      'Separate high-frequency CRDT sync channels from durable domain APIs',
      'Make concurrency constraints explicit via row locks, versioned docs, or transactions',
      'Document architectural trade-offs honestly alongside the implementation',
    ],
    proof: 'CollabCode · FlashFlow · Flux',
  },
  {
    code: '02',
    title: 'Backend & Distributed Architecture',
    summary:
      'Designing services that isolate failure domains, protect shared state under contention, and stay understandable as complexity grows.',
    focusPoints: [
      'Per-tree workspace isolation and embedded adjacency lists in MongoDB',
      'Redis caching layers, single-use WebSocket tickets, and atomic Lua + Streams reservations',
      'Relational concurrency with PostgreSQL PESSIMISTIC_WRITE row locking',
    ],
    proof: 'FamilyShell LLP · FlashFlow · Flux',
  },
  {
    code: '03',
    title: 'AI & Agentic Engineering',
    summary:
      'Treating AI software as systems engineering first: deterministic orchestration, scoped tool interfaces, retrieval quality, and safe execution sandboxes.',
    focusPoints: [
      'Custom framework-free ReAct loop (10 tools, no LangChain) gating PRs on passing tests',
      'Python AST chunking into ChromaDB to preserve function and class boundaries',
      'Multi-provider LLM failover across Gemini, Groq, OpenRouter & Ollama with key rotation and 429 cooldown',
    ],
    proof: 'NeuraSWE · 100+ pytest CI tests · OCI & Agentic AI',
  },
  {
    code: '04',
    title: 'Cloud, DevOps & Upstream Rigor',
    summary:
      'Shipping repeatable environments and contributing directly to production-grade open-source repositories where every edge case faces maintainer scrutiny.',
    focusPoints: [
      'Docker Compose, Kubernetes manifests, NGINX Ingress, HPAs, and k6 load tests',
      'CI/CD container pipelines from GitHub Actions to Docker Hub and AWS EC2',
      'Upstream tests run under Go -race and Apache Beam distributed LocalCluster suites',
    ],
    proof: '7 Merged PRs in Kubernetes & Apache Beam',
  },
];

export const methodologyStages: MethodologyStage[] = [
  {
    step: '01',
    name: 'Problem',
    tagline: 'Frame invariants & failure surfaces',
    detail:
      'Identify the real bottleneck before choosing tools — whether it is cross-tree data leakage, concurrent bid races, or coupling keystrokes to REST APIs.',
    artifact: 'Problem statement & domain boundaries',
  },
  {
    step: '02',
    name: 'Research',
    tagline: 'Inspect constraints & upstream patterns',
    detail:
      'Read existing implementations, database locking semantics, CRDT guarantees, and upstream maintainer conventions to avoid brittle abstractions.',
    artifact: 'Protocol, storage & concurrency notes',
  },
  {
    step: '03',
    name: 'Architecture',
    tagline: 'Partition responsibilities explicitly',
    detail:
      'Define service boundaries, data ownership, queues, and synchronization protocols so each component can scale, recover, and be reasoned about independently.',
    artifact: 'Service topology & data contracts',
  },
  {
    step: '04',
    name: 'Implementation',
    tagline: 'Write transparent, testable code',
    detail:
      'Prefer explicit control flow over opaque wrappers — such as building a ReAct loop without LangChain or isolating MongoDB transactions and optimistic locks.',
    artifact: 'Typed services, UI & isolated runtimes',
  },
  {
    step: '05',
    name: 'Testing',
    tagline: 'Verify edge cases & contention',
    detail:
      'Validate behavior under race conditions, restarts, malformed upstream errors, and load with pytest CI suites, Go -race tests, LocalCluster tests, and k6 scripts.',
    artifact: 'Regression suites & load scenarios',
  },
  {
    step: '06',
    name: 'Deployment',
    tagline: 'Package for repeatable execution',
    detail:
      'Containerize services with Docker and Docker Compose, define Kubernetes manifests and HPA specs, and automate builds through GitHub Actions.',
    artifact: 'Dockerfiles, K8s specs & CI pipelines',
  },
];

// Aligned with verified GitHub repositories & resume.
export const projects: Project[] = [
  {
    id: 'neuraswe',
    number: '01',
    name: 'NeuraSWE',
    category: 'AI ENGINEERING',
    eyebrow: 'Autonomous AI software-engineering agent',
    summary:
      'A framework-free ReAct agent (10 tools, no LangChain) that turns GitHub issues and Jira tickets into sandboxed Docker runs, streams every reasoning step to a live React dashboard, and opens pull requests only after tests pass.',
    problem:
      'Software engineering agents need reliable code understanding, safe execution, and integration with the ticket workflows engineers already use — without coupling tightly to a single LLM provider or opaque framework, and with every step observable.',
    solution:
      'A framework-free ReAct loop drives 10 tools across FastAPI, Redis/arq, and Socket.IO: RAG code search backed by Python AST chunking and ChromaDB, resource-limited Docker sandboxes, file editing, test runners that gate PR creation, and GitHub/Jira webhooks. Multi-provider LLM failover routes across Gemini, Groq, OpenRouter, and Ollama with key rotation and 429 cooldown. A redesigned React dashboard (light/dark aurora-glass theme, analytics charts, trajectory tracking, reasoning timeline, run controls) shows tool calls, diffs, tests, and generated PR descriptions live, backed by 100+ pytest tests in CI.',
    architecture: [
      'GitHub Issues / Jira webhooks → job intake → Redis/arq queue + Socket.IO stream',
      'Framework-free ReAct loop (10 tools, no LangChain) → test-gated PR output with generated PR description',
      'RAG code search: Python AST chunking → ChromaDB vector retrieval (Ollama embeddings)',
      'Multi-provider LLM failover (Gemini, Groq, OpenRouter, Ollama) with key rotation & 429 cooldown',
      'React dashboard: live run trace, trajectory & analytics charts, stop/delete/bulk-clean run controls',
    ],
    decisions: [
      'Build the ReAct loop without LangChain to keep control flow, retries, and tool dispatch explicit and testable.',
      'Gate pull request creation behind passing test execution inside resource-limited Docker sandboxes.',
      'Use Python AST chunking for ChromaDB indexing so function and class boundaries stay intact in retrieval.',
      'Implement multi-provider LLM failover with key rotation and 429 cooldown instead of binding to one vendor.',
      'Stream the full trajectory over Socket.IO so every reasoning step, tool call, and observation is auditable.',
    ],
    capabilities: [
      '10-tool ReAct (no LangChain)',
      'AST-chunked ChromaDB RAG',
      '4-provider LLM failover + 429 cooldown',
      'Test-gated Docker sandbox',
      'Live dashboard + trajectory analytics',
      '100+ pytest tests in CI',
    ],
    tradeoff:
      'Building the agent loop from scratch requires more code than using a framework but yields full control over retry logic, tool dispatch, and error surfaces. Docker cold-start adds latency to execution tasks. Autonomy claims are strictly scoped to what the repository source demonstrates.',
    result:
      'The repository contains the framework-free ReAct engine, all 10 tools, the Python AST RAG pipeline, Docker execution harness, multi-provider LLM failover, GitHub/Jira webhook handlers, a modernized light/dark React dashboard with analytics and trajectory views, and 100+ pytest tests running in CI.',
    stack: [
      'Python',
      'FastAPI',
      'React',
      'PostgreSQL',
      'Redis',
      'ChromaDB',
      'Docker',
      'Socket.IO',
      'pytest',
      'GitHub Actions',
    ],
    repository: 'https://github.com/Gaurav598/NeuraSWE',
  },
  {
    id: 'codecollab',
    number: '02',
    name: 'CollabCode',
    category: 'COLLABORATIVE SYSTEMS',
    eyebrow: 'AI-powered real-time collaborative IDE',
    summary:
      'A browser-based multi-file IDE where Monaco and Yjs CRDT documents sync over an authenticated Node.js WebSocket service with durable MongoDB snapshots, plus WebRTC audio/video, STOMP chat, Spotlight follow mode, code-history restore, AI inline diffs, and a bundled 7-language Docker execution service with an interactive PTY terminal.',
    problem:
      'Shared multi-file coding sessions need responsive edit propagation without routing every keystroke through the application API, while still enforcing room roles, authenticated realtime channels, durable recovery, and abuse protection on code execution.',
    solution:
      'A Next.js workspace binds Monaco to Yjs over a dedicated sync service using 30-second single-use WebSocket tickets, with Redis Pub/Sub fan-out and MongoDB-backed versioned snapshots as the durable authority. Spring Boot owns rooms, file persistence, STOMP chat, email/Google/GitHub auth with short-lived JWTs and HttpOnly refresh cookies, and owner/editor/viewer RBAC. On top: Follow-me/Spotlight mode, Code History with split/inline diff and 1-click CRDT restore, GitHub repo import/push, AI autocomplete with Accept/Reject inline diff preview, and a hardened local execution service (non-root, cap_drop ALL, resource caps) running C, C++, Java, Python, JavaScript, TypeScript, and Go in a real-time PTY terminal.',
    architecture: [
      'Monaco + Yjs CRDT in Next.js → authenticated Node.js sync service (single-use WS tickets) ↔ Redis Pub/Sub',
      'MongoDB versioned Yjs snapshots (compare-and-swap) as durable authority; Redis for live convergence & recovery',
      'Spring Boot API: rooms, files, STOMP chat, OAuth2/JWT, owner/editor/viewer RBAC, AI & execution gateways',
      'Hardened execution-service: 7 runtimes, interactive PTY terminal, non-root + resource caps',
      'WebRTC mic/camera/screen mesh with authenticated signaling · Docker Compose (6 services)',
    ],
    decisions: [
      'Separate the high-frequency CRDT edit channel from the Spring Boot domain API so sync scales independently.',
      'Treat MongoDB as the durable document authority and Redis as live-convergence only, never as the commit.',
      'Replace long-lived JWTs in sync URLs with 30-second single-use WebSocket tickets scoped to user, room, and file.',
      'Report honest sync states (connecting, syncing, live, offline) rather than claiming per-edit durable acknowledgement.',
      'Bundle a locally hardened execution service and document that untrusted multi-tenant traffic needs a VM-grade sandbox.',
    ],
    capabilities: [
      'Monaco + Yjs CRDT sync',
      'Spotlight follow mode & Code History restore',
      'AI inline diff preview (Accept/Reject)',
      '7-language PTY execution service',
      'GitHub import/push & OAuth2/JWT',
      'WebRTC + STOMP chat',
    ],
    tradeoff:
      'Splitting the sync service from the Spring Boot API adds cross-service coordination overhead. The Live indicator reflects Yjs convergence, not a per-edit MongoDB acknowledgement, WebRTC stays a small-room mesh, and the bundled execution service is hardened for local/demo use rather than VM-level isolation. No synthetic latency benchmarks are claimed.',
    result:
      'The repository ships the Next.js/Monaco/Yjs workspace, authenticated sync service with durable snapshots, Spring Boot backend, 7-runtime execution service, Docker Compose stack, and an automated test suite (JUnit, Vitest, node:test, Playwright two-browser spec) wired into CI.',
    stack: [
      'Next.js',
      'TypeScript',
      'Monaco',
      'Yjs',
      'Node.js',
      'Spring Boot',
      'Redis',
      'MongoDB',
      'WebRTC',
      'OAuth2',
      'Docker Compose',
    ],
    repository: 'https://github.com/Gaurav598/CollabCode',
  },
  {
    id: 'flashflow',
    number: '03',
    name: 'FlashFlow',
    category: 'DISTRIBUTED BACKEND',
    eyebrow: 'High-throughput distributed flash-sale engine',
    summary:
      'A dual-mode flash-sale engine: a recoverable sync reservation saga and an async Redis Lua + Streams fast path that sustained 15,377 RPS (600,000 requests, p95 24.4 ms, 0% errors, zero overselling) behind an Nginx load balancer, with a waiting room, circuit breakers, and full observability.',
    problem:
      'Over-subscribed flash-sale bursts compete for a small inventory pool while authentication, order writes, and payments place distinct demands on the backend. A single monolith cannot isolate failure domains, guarantee zero overselling, or scale the hot path independently.',
    solution:
      'Node.js microservices (API Gateway, Auth, Order, Stock) sit behind Nginx with 6 gateway replicas. The sync mode runs a lease-fenced reservation saga with a MongoDB transactional outbox into Redis Streams. The fast path executes a single-RTT Redis Lua EVALSHA that enforces idempotency, sale windows, per-user caps, waiting-room passes, and atomic available→sold transitions, then a consumer group persists orders in 500-item MongoDB bulkWrite batches. Add a FIFO virtual waiting room, 3-state circuit breakers, Jaeger/Prometheus/Grafana observability, an admin-gated control dashboard with a bundled k6 40k-user load engine, and Kubernetes manifests with HPAs.',
    architecture: [
      'Nginx (least_conn, 6× api-gateway) → edge JWT verification → Auth / Order / Stock services',
      'Fast path: single Redis Lua EVALSHA (idempotency + rules + queue + stock + XADD) → 202 Accepted → Streams consumer → MongoDB bulkWrite',
      'Sync path: Mongo intent → Redis reserve + confirm → transactional outbox → Redis Streams → async payment worker',
      'FIFO waiting room, sale scheduler rules, and 3-state circuit breakers (closed / half_open / open)',
      'OpenTelemetry → Jaeger, Prometheus, Grafana · Docker Compose, Kubernetes + NGINX Ingress + HPAs · k6 + chaos drills',
    ],
    decisions: [
      'Offer a dual-mode engine (sync saga vs. async fast path) sharing one Redis inventory and idempotency keyspace.',
      'Collapse reservation rules into one atomic Lua script so oversell is impossible by construction on the hot path.',
      'Persist fast-path orders through Redis Streams and batched bulkWrite to keep MongoDB off the request path.',
      'Use a transactional outbox and lease-fenced recovery so a crash mid-saga never strands a payment.',
      'Document benchmark scope honestly: single-workstation runs, with Redis/Mongo topology called out for production.',
    ],
    capabilities: [
      '15,377 RPS · p95 24.4 ms · 0 oversell',
      'Redis Lua + Streams fast path',
      'Waiting room & circuit breakers',
      'Jaeger / Prometheus / Grafana',
      'Kubernetes + HPAs + k6 + chaos tests',
    ],
    tradeoff:
      'Benchmarks come from a single local workstation with single-node Redis (appendfsync everysec); production throughput depends on cross-AZ latency, Redis Cluster/Sentinel, and MongoDB replica sizing. The fast path acknowledges with 202 before MongoDB persistence, trading immediate durability for throughput, while the sync saga remains available for strict commits.',
    result:
      'The repository includes all services, both engine modes, Lua scripts, the waiting room and breakers, observability stack, admin dashboard with k6 engine, Kubernetes manifests, a 10-test real-Redis concurrency suite, E2E and 5 chaos drills, and GitHub Actions CI with Trivy scanning.',
    stack: [
      'Node.js',
      'Express',
      'Redis',
      'MongoDB',
      'Docker',
      'Kubernetes',
      'NGINX',
      'k6',
      'Prometheus',
      'Jaeger',
    ],
    repository: 'https://github.com/Gaurav598/FlashFlow-Distributed-Engine',
  },
  {
    id: 'flux',
    number: '04',
    name: 'Flux',
    category: 'MOBILITY & REAL-TIME',
    eyebrow: 'Ride-hailing platform & transactional bidding backend',
    summary:
      'A multi-client ride-hailing platform with separate passenger and rider React Native apps, a React admin dashboard, and a Spring Boot backend (80+ endpoints) featuring row-locked bid acceptance, a booking state machine, native STOMP + FCM realtime, rider wallets, and AWS EC2 CI/CD.',
    problem:
      'A ride marketplace must coordinate passenger requests, competing rider bids, serialized acceptance under concurrency, and live ride state across distinct mobile roles — while keeping realtime delivery an accelerator, not the source of truth.',
    solution:
      'Spring Boot and PostgreSQL expose 80+ role-scoped endpoints. Firebase phone OTP (server-verified identity) leads to JWT access/refresh tokens with enforced token types. Bid acceptance uses PostgreSQL PESSIMISTIC_WRITE locks with ordered row locking and a booking state machine. Booking and rider-location events publish after transaction commit over native STOMP (/ws-native) with versioned IDs for duplicate/out-of-order suppression; mobile clients use heartbeats, jittered exponential reconnect, and REST reconciliation. Recent work added System/Light/Dark themes across web and mobile, an offline zoomable India map, live rider-status sync, and 85/15 ride-split wallets with withdrawals.',
    architecture: [
      'Passenger & Rider React Native apps + React admin → Spring Boot modular monolith (80+ endpoints)',
      'Auth: Firebase phone OTP (server-verified) → JWT access & refresh tokens with enforced token types',
      'PostgreSQL PESSIMISTIC_WRITE row locks + booking state machine → serialized bid acceptance',
      'Post-commit STOMP events (versioned) + FCM push; clients reconcile via REST after reconnect',
      'Wallets with 85/15 ride split & withdrawals · GitHub Actions → Docker Hub → AWS EC2',
    ],
    decisions: [
      'Keep a modular Spring Boot monolith — no microservice split was justified by the workload.',
      'Treat realtime as an acceleration path; authoritative state is reconciled through REST on every reconnect.',
      'Publish STOMP events only after transaction commit, carrying booking versions to drop duplicates and stale updates.',
      'Derive the phone identity from the verified Firebase token and reject mismatching client claims.',
      'Separate passenger and rider journeys into dedicated React Native apps to remove role-switching complexity.',
    ],
    capabilities: [
      '80+ role-scoped endpoints',
      'PESSIMISTIC_WRITE + booking state machine',
      'Post-commit STOMP + FCM realtime',
      'System / Light / Dark themes',
      '85/15 ride-split wallets',
      'AWS EC2 CI/CD pipeline',
    ],
    tradeoff:
      'Built as a demo/learning platform with documented production gaps — the simple STOMP broker is single-instance, payments are free/demo subscriptions, and no commercial operation is claimed. PESSIMISTIC_WRITE guarantees correctness under concurrent accepts at the cost of higher contention under extreme write volume.',
    result:
      'The repository contains passenger and rider mobile apps, Spring Boot APIs with PostgreSQL concurrency tests, row-locked bid acceptance, native STOMP/FCM integration, offline map support, wallets, an admin dashboard, and a GitHub Actions EC2 deployment workflow, documented in architecture, API, and engineering-upgrade reports.',
    stack: [
      'Spring Boot',
      'PostgreSQL',
      'React Native',
      'React',
      'Firebase',
      'STOMP',
      'Docker',
      'GitHub Actions',
      'AWS EC2',
    ],
    repository: 'https://github.com/Gaurav598/Flux',
    note: 'Demo / learning project',
  },
];

// Checked against linked GitHub pull requests & resume.
export const contributions: Contribution[] = [
  {
    repo: 'kubernetes/client-go',
    ecosystem: 'Kubernetes',
    number: 143105,
    status: 'Merged',
    lang: 'Go',
    title: 'Fix nil-pointer panic in NewDialer & NewDialerWithTracker (connrotation)',
    detail:
      'Fixed a nil-pointer panic in NewDialer and NewDialerWithTracker when a nil dial function is supplied despite the documented default, falling back to net.Dialer.DialContext; added regression tests also run under -race.',
    url: 'https://github.com/kubernetes/kubernetes/pull/143105',
  },
  {
    repo: 'apache/beam',
    ecosystem: 'Apache Beam',
    number: 40496,
    status: 'Merged',
    lang: 'Python',
    title: 'Add opt-in --dask_lazy_side_inputs streaming for Dask runner',
    detail:
      'Bounded side-input memory to the largest partition by adding an opt-in --dask_lazy_side_inputs mode that streams bags one partition at a time and uses worker_client() to avoid worker deadlocks; wrote 9 unit and distributed tests.',
    url: 'https://github.com/apache/beam/pull/40496',
  },
  {
    repo: 'apache/beam',
    ecosystem: 'Apache Beam',
    number: 40625,
    status: 'Merged',
    lang: 'Python',
    title: 'Fix string annotations & forward references degrading to Any in typehints',
    detail:
      'Fixed string annotations and forward references degrading to Any in the Python typehints module by resolving via typing.get_type_hints, with unit test coverage.',
    url: 'https://github.com/apache/beam/pull/40625',
  },
  {
    repo: 'kubernetes-sigs/dra-example-driver',
    ecosystem: 'Kubernetes',
    number: 259,
    status: 'Merged',
    lang: 'Go',
    title: 'Recreate missing CDI specs when restoring claims from checkpoint',
    detail:
      'Fixed recovery of prepared DRA claims after node or runtime restarts by recreating missing CDI specification files from checkpoint, with tests covering missing files, idempotent restore, and recreation failure.',
    url: 'https://github.com/kubernetes-sigs/dra-example-driver/pull/259',
  },
  {
    repo: 'apache/beam',
    ecosystem: 'Apache Beam',
    number: 40631,
    status: 'Merged',
    lang: 'Python',
    title: 'Stop quota-retry filter masking HttpError with JSONDecodeError on non-JSON 403s',
    detail:
      'Fixed BigQuery I/O quota-retry handling so non-JSON 403 responses do not raise JSONDecodeError and silently mask the underlying HttpError.',
    url: 'https://github.com/apache/beam/pull/40631',
  },
  {
    repo: 'kubernetes/perf-tests',
    ecosystem: 'Kubernetes',
    number: 4182,
    status: 'Merged',
    lang: 'Go',
    title: 'ClusterLoader2 rolling-update status fix',
    detail:
      'Clarified pod startup reporting in ClusterLoader2 when a rolling update temporarily exceeds desired replicas, with regression coverage.',
    url: 'https://github.com/kubernetes/perf-tests/pull/4182',
  },
  {
    repo: 'kubernetes/website',
    ecosystem: 'Kubernetes',
    number: 57960,
    status: 'Merged',
    lang: 'Docs',
    title: 'Kubelet reservedSystemCPUs documentation correction',
    detail:
      'Corrected kubelet documentation for reservedSystemCPUs and incompatible cgroup settings to prevent misconfiguration.',
    url: 'https://github.com/kubernetes/website/pull/57960',
  },
];

export const experience: Experience[] = [
  {
    role: 'Software Engineer Intern',
    company: 'FamilyShell LLP',
    period: 'May 2026 – Aug 2026',
    location: 'Remote',
    summary:
      'Redesigned and built the Family Tree module end-to-end across FastAPI, MongoDB, Redis, and Flutter (BLoC) — cutting load latency by ~79% while enforcing workspace isolation, atomic bilateral transactions, and optimistic concurrency control.',
    highlights: [
      {
        area: 'Workspace Data Isolation',
        detail:
          'Redesigned the module from one global shared graph into isolated per-tree workspaces with embedded adjacency lists, eliminating cross-tree data leakage.',
      },
      {
        area: 'Latency Reduction (~79%)',
        detail:
          'Cut Family Tree load latency from 4.7 s to ~1 s by restructuring the MongoDB data model and FastAPI query path.',
      },
      {
        area: 'Atomic Consistency',
        detail:
          'Added MongoDB transactions for bilateral relationship synchronization so both sides of a relationship commit atomically.',
      },
      {
        area: 'Concurrency Control',
        detail:
          'Implemented optimistic concurrency control using versioned documents to prevent inconsistent family graphs under concurrent edits.',
      },
      {
        area: 'Validation Engine',
        detail:
          'Built a service-layer validation engine enforcing cycle detection, age-gap constraints, and marriage rules.',
      },
      {
        area: 'Caching, Real-Time & BLoC UI',
        detail:
          'Built three Redis cache layers, owner/viewer RBAC, invitation flows, real-time sockets, and Flutter client views in BLoC.',
      },
    ],
    stack: ['FastAPI', 'MongoDB', 'Redis', 'Flutter (BLoC)', 'WebSockets', 'Python'],
  },
];

export const techEcosystem: TechDomain[] = [
  {
    id: 'languages',
    code: '01',
    title: 'Languages',
    subtitle: 'Systems, backend services & web clients',
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'Go', 'C++', 'SQL'],
    appliedIn: ['Kubernetes (Go)', 'Apache Beam (Python)', 'Flux (Java)', 'CollabCode (TS/JS)'],
  },
  {
    id: 'backend',
    code: '02',
    title: 'Backend Engineering',
    subtitle: 'APIs, concurrency, messaging & auth',
    items: [
      'Spring Boot',
      'FastAPI',
      'Node.js',
      'Express.js',
      'Microservices',
      'Distributed Systems',
      'WebSockets',
      'STOMP',
      'OAuth2 / JWT',
    ],
    appliedIn: ['FamilyShell LLP', 'CollabCode', 'FlashFlow', 'Flux', 'NeuraSWE'],
  },
  {
    id: 'frontend',
    code: '03',
    title: 'Frontend & Mobile',
    subtitle: 'Collaborative editors, web & cross-platform apps',
    items: ['React', 'Next.js', 'React Native', 'Flutter (BLoC)', 'Monaco Editor', 'WebRTC'],
    appliedIn: ['CollabCode', 'FamilyShell LLP', 'Flux', 'NeuraSWE'],
  },
  {
    id: 'databases',
    code: '04',
    title: 'Databases & Data',
    subtitle: 'Relational locks, document stores, caches & vectors',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'ChromaDB'],
    appliedIn: ['Flux', 'FamilyShell LLP', 'FlashFlow', 'CollabCode', 'NeuraSWE'],
  },
  {
    id: 'cloud',
    code: '05',
    title: 'Cloud & DevOps',
    subtitle: 'Containers, orchestration, ingress & load testing',
    items: [
      'Docker',
      'Docker Compose',
      'Kubernetes',
      'AWS',
      'GitHub Actions (CI/CD)',
      'Nginx',
      'k6',
    ],
    appliedIn: ['FlashFlow', 'CollabCode', 'Flux', 'NeuraSWE', 'Kubernetes OSS'],
  },
  {
    id: 'ai',
    code: '06',
    title: 'AI & Machine Learning',
    subtitle: 'Agent loops, AST retrieval & multi-provider resilience',
    items: [
      'LLM Agents (ReAct)',
      'RAG',
      'Python AST Chunking',
      'Multi-LLM Failover',
      'Generative AI',
    ],
    appliedIn: ['NeuraSWE', 'OCI AI & Agentic AI Foundations'],
  },
  {
    id: 'tools',
    code: '07',
    title: 'Core CS & Tooling',
    subtitle: 'Real-time primitives, testing & engineering foundations',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'System Design',
      'Yjs (CRDT)',
      'Socket.IO',
      'Dask',
      'pytest',
    ],
    appliedIn: ['LeetCode Knight', 'CollabCode', 'Apache Beam', 'NeuraSWE'],
  },
];

export const achievements: Achievement[] = [
  {
    title: 'LeetCode Knight',
    detail: 'Contest rating 1987 · 700+ problems solved',
    category: 'ALGORITHMS',
    url: 'https://leetcode.com/u/Gaurav598',
  },
  {
    title: 'AWS Academy – Cloud Foundations',
    detail: 'Amazon Web Services · Cloud Credential',
    category: 'CLOUD',
  },
  {
    title: 'Oracle Cloud Infrastructure Certified Architect Associate',
    detail: 'Oracle · OCI Architecture Certificate',
    category: 'CLOUD',
  },
  {
    title: 'Oracle OCI AI Foundations Associate',
    detail: 'Oracle · AI Certificate',
    category: 'AI',
  },
  {
    title: 'Agentic AI Foundations Associate',
    detail: 'Agentic AI Certificate',
    category: 'AI AGENTS',
  },
];
