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
    anchors: ['FamilyShell LLP', 'CodeCollab', 'Flux API'],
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
      'Service decomposition, Yjs CRDT synchronization, atomic Redis DECRBY/INCRBY reservations, rate limiting, and explicit failure reasoning.',
    anchors: ['FlashFlow', 'CodeCollab', 'Apache Beam'],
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
    anchors: ['CodeCollab IDE', 'FamilyShell BLoC', 'Flux Mobile'],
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
    proof: 'CodeCollab · FlashFlow · Flux',
  },
  {
    code: '02',
    title: 'Backend & Distributed Architecture',
    summary:
      'Designing services that isolate failure domains, protect shared state under contention, and stay understandable as complexity grows.',
    focusPoints: [
      'Per-tree workspace isolation and embedded adjacency lists in MongoDB',
      'Redis caching layers, 30 req/min rate limiting, and atomic DECRBY/INCRBY reservations',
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
    proof: 'NeuraSWE · ~77 pytest CI tests · OCI & Agentic AI',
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
      'A framework-free ReAct agent (10 tools, no LangChain) that turns GitHub issues and Jira tickets into sandboxed Docker runs and opens pull requests only after tests pass.',
    problem:
      'Software engineering agents need reliable code understanding, safe execution, and integration with the ticket workflows engineers already use — without coupling tightly to a single LLM provider or opaque framework.',
    solution:
      'A framework-free ReAct loop drives 10 tools across FastAPI, Redis/arq, and Socket.IO: RAG code search backed by Python AST chunking and ChromaDB, resource-limited Docker execution sandboxes, file editing, test runners that gate PR creation, and GitHub/Jira webhooks. Multi-provider LLM failover routes across Gemini, Groq, OpenRouter, and Ollama with API key rotation and 429 cooldown handling, backed by ~77 pytest tests in CI.',
    architecture: [
      'GitHub Issues / Jira webhooks → job intake → Redis/arq queue + Socket.IO stream',
      'Framework-free ReAct loop (10 tools, no LangChain) → test-gated PR output',
      'RAG code search: Python AST chunking → ChromaDB vector retrieval',
      'Multi-provider LLM failover (Gemini, Groq, OpenRouter, Ollama) with key rotation & 429 cooldown',
    ],
    decisions: [
      'Build the ReAct loop without LangChain to keep control flow, retries, and tool dispatch explicit and testable.',
      'Gate pull request creation behind passing test execution inside resource-limited Docker sandboxes.',
      'Use Python AST chunking for ChromaDB indexing so function and class boundaries stay intact in retrieval.',
      'Implement multi-provider LLM failover (Gemini, Groq, OpenRouter, Ollama) with key rotation and 429 cooldown.',
      'Maintain ~77 pytest tests in CI alongside Socket.IO live progress streaming.',
    ],
    capabilities: [
      '10-tool ReAct (no LangChain)',
      'AST-chunked ChromaDB RAG',
      '4-provider LLM failover + 429 cooldown',
      'Test-gated Docker sandbox',
      '~77 pytest CI tests',
    ],
    tradeoff:
      'Building the agent loop from scratch requires more code than using a framework but yields full control over retry logic, tool dispatch, and error surfaces. Docker cold-start adds latency to execution tasks. Autonomy claims are strictly scoped to what the repository source demonstrates.',
    result:
      'The repository contains the framework-free ReAct engine, all 10 tools, Python AST RAG pipeline, Docker execution harness, multi-provider LLM failover with key rotation and 429 cooldown, webhook handlers, and ~77 pytest tests running in CI.',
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
    name: 'CodeCollab',
    category: 'COLLABORATIVE SYSTEMS',
    eyebrow: 'Real-time collaborative development environment',
    summary:
      'A multi-file collaborative coding workspace where Monaco and Yjs CRDT documents sync over a dedicated Node.js WebSocket service, paired with WebRTC audio/video, STOMP chat, room RBAC, and a Redis rate-limited code-execution API.',
    problem:
      'Shared multi-file coding sessions need responsive edit propagation without routing every keystroke through the application API, while still enforcing OAuth2 security, room roles, and abuse protection on code execution.',
    solution:
      'A Next.js workspace binds Monaco to Yjs (CRDT) over a dedicated Node.js WebSocket sync service with Redis Pub/Sub fan-out. Spring Boot owns rooms, file persistence, STOMP chat, Google/GitHub OAuth2 and JWT authentication, and room RBAC. WebRTC adds audio/video/screen sharing, while a code-execution API enforces Redis rate limiting (30 req/min per user) and packages cleanly with Docker Compose.',
    architecture: [
      'Monaco + Yjs CRDT in Next.js → dedicated Node.js WebSocket sync service ↔ Redis Pub/Sub',
      'Spring Boot API: rooms, file storage, STOMP chat, Google/GitHub OAuth2, JWT & room RBAC',
      'Code-execution API in isolated containers protected by Redis rate limiting (30 req/min/user)',
      'WebRTC audio/video/screen sharing + Docker Compose deployment',
    ],
    decisions: [
      'Separate the high-frequency CRDT edit channel from the Spring Boot domain API so sync scales independently.',
      'Adopt Yjs CRDT for conflict-free multi-file concurrent editing without operational transformation.',
      'Secure sessions with Google/GitHub OAuth2 and JWT, paired with role-based room authorization.',
      'Protect the container code-execution endpoint using Redis rate limiting at 30 req/min per user.',
    ],
    capabilities: [
      'Monaco + Yjs CRDT sync',
      'Google/GitHub OAuth2 & JWT',
      'Redis rate limit (30 req/min)',
      'WebRTC audio/video & STOMP chat',
      'Docker Compose deployment',
    ],
    tradeoff:
      'Splitting the sync service from the Spring Boot API introduces cross-service coordination overhead. File persistence is eventually consistent with live edits; no synthetic latency benchmarks are claimed here.',
    result:
      'The repository includes the multi-file Monaco + Yjs binding, remote cursors and presence, Google/GitHub OAuth2 + JWT auth, room RBAC, STOMP chat, WebRTC media, Redis rate-limited execution API, and Docker Compose setup.',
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
    repository: 'https://github.com/Gaurav598/CodeCollab',
  },
  {
    id: 'flashflow',
    number: '03',
    name: 'FlashFlow',
    category: 'DISTRIBUTED BACKEND',
    eyebrow: 'Distributed flash sale & inventory reservation engine',
    summary:
      'Four Node.js microservices (API Gateway, Auth, Order, Stock) with gateway-level JWT verification, atomic Redis DECRBY reservation with INCRBY correction, Docker & Kubernetes (NGINX Ingress, HPAs), and k6 load testing.',
    problem:
      'Over-subscribed flash-sale bursts compete for a small inventory pool while authentication and order writes place distinct demands on the backend. A single monolith cannot isolate these failure domains or scale bottlenecks independently.',
    solution:
      'An Express API Gateway validates JWTs at the edge and routes traffic to Auth, Order, and Stock services. Redis holds the inventory counter while MongoDB stores users and orders. The Stock service rejects over-subscribed requests using atomic Redis DECRBY reservations paired with INCRBY compensation on underflow. Packaged with Docker, Kubernetes Deployments, NGINX Ingress, CPU-based HPAs, and k6 load-test scenarios.',
    architecture: [
      'NGINX Ingress → Express API Gateway (edge JWT verification) → Auth / Order',
      'Order Service → Stock Service → atomic Redis DECRBY reservation & INCRBY correction',
      'Auth & Order Services → MongoDB persistence (isolated from inventory counter)',
      'Docker + Kubernetes Deployments, NGINX Ingress & CPU-based HPAs; load-tested with k6',
    ],
    decisions: [
      'Isolate API Gateway, Auth, Order, and Stock workloads into four Node.js microservices for independent scaling.',
      'Verify JWTs at the gateway layer so downstream microservices do not duplicate authentication logic.',
      'Use atomic Redis DECRBY for reservation and INCRBY correction to reject over-subscribed requests cleanly.',
      'Exercise the reservation path under concurrency with k6 scripts and Kubernetes HPA manifests.',
    ],
    capabilities: [
      '4 Node.js microservices',
      'Gateway JWT verification',
      'Redis DECRBY + INCRBY correction',
      'Kubernetes + NGINX + HPAs',
      'k6 load-test scenarios',
    ],
    tradeoff:
      'The stock decrement and order write occur across two separate services rather than a distributed transaction: a reservation can succeed while the MongoDB write fails. This limitation is documented explicitly; no unverified throughput figure is claimed here.',
    result:
      'The source includes all four microservices, gateway JWT auth, Redis DECRBY/INCRBY reservation logic, Dockerfiles, Kubernetes & NGINX Ingress manifests, CPU-based HPAs, and k6 load-test scripts.',
    stack: ['Node.js', 'Express', 'Redis', 'MongoDB', 'Docker', 'Kubernetes', 'NGINX', 'k6'],
    repository: 'https://github.com/Gaurav598/FlashFlow-Distributed-Engine',
  },
  {
    id: 'flux',
    number: '04',
    name: 'Flux',
    category: 'MOBILITY & REAL-TIME',
    eyebrow: 'Ride-hailing platform & transactional bidding backend',
    summary:
      'A multi-client ride-hailing architecture featuring separate passenger and rider React Native apps, a Spring Boot backend (~60 endpoints), row-locked bid acceptance, STOMP/FCM events, and AWS EC2 CI/CD.',
    problem:
      'A ride marketplace must coordinate passenger requests, competing rider bids, serialized acceptance under concurrency, and live ride state transitions across distinct mobile roles.',
    solution:
      'Spring Boot and PostgreSQL power ~60 endpoints across passenger, rider, and admin roles. Firebase phone OTP handles initial auth with JWT access/refresh tokens thereafter. Bid acceptance uses PostgreSQL PESSIMISTIC_WRITE row locking to serialize competing accepts. STOMP and Firebase Cloud Messaging deliver real-time events across separate passenger and rider React Native apps and a React admin dashboard. GitHub Actions builds and deploys Docker images to AWS EC2.',
    architecture: [
      'Passenger & Rider React Native apps + React admin → Spring Boot API (~60 endpoints)',
      'Auth layer: Firebase phone OTP → JWT access & refresh token lifecycle',
      'PostgreSQL PESSIMISTIC_WRITE row locking → serialized bid acceptance',
      'STOMP in-app messaging + FCM push notifications · GitHub Actions → Docker Hub → AWS EC2',
    ],
    decisions: [
      'Separate passenger and rider journeys into dedicated React Native apps to eliminate role-switching complexity.',
      'Apply PostgreSQL PESSIMISTIC_WRITE row locking during bid acceptance so concurrent accepts serialize cleanly.',
      'Decouple Firebase OTP and JWT authentication from core ride state logic so the auth boundary stays replaceable.',
      'Pair STOMP for active in-app events with FCM for background delivery across both app states.',
    ],
    capabilities: [
      '~60 role-scoped endpoints',
      'PESSIMISTIC_WRITE locking',
      'STOMP + FCM real-time',
      'Dual React Native apps',
      'AWS EC2 CI/CD pipeline',
    ],
    tradeoff:
      'Built as a demo/learning platform with documented production gaps — no live payments or commercial operation is claimed. PESSIMISTIC_WRITE guarantees correctness under concurrent accepts at the cost of higher contention under extreme write volume.',
    result:
      'The repository contains passenger and rider mobile screens, Spring Boot APIs, row-locked bid acceptance, STOMP/FCM integration, map/location endpoints, admin UI, and GitHub Actions EC2 deployment workflow.',
    stack: [
      'Spring Boot',
      'PostgreSQL',
      'React Native',
      'React',
      'Firebase',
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
    appliedIn: ['Kubernetes (Go)', 'Apache Beam (Python)', 'Flux (Java)', 'CodeCollab (TS/JS)'],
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
    appliedIn: ['FamilyShell LLP', 'CodeCollab', 'FlashFlow', 'Flux', 'NeuraSWE'],
  },
  {
    id: 'frontend',
    code: '03',
    title: 'Frontend & Mobile',
    subtitle: 'Collaborative editors, web & cross-platform apps',
    items: ['React', 'Next.js', 'React Native', 'Flutter (BLoC)', 'Monaco Editor', 'WebRTC'],
    appliedIn: ['CodeCollab', 'FamilyShell LLP', 'Flux', 'NeuraSWE'],
  },
  {
    id: 'databases',
    code: '04',
    title: 'Databases & Data',
    subtitle: 'Relational locks, document stores, caches & vectors',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'ChromaDB'],
    appliedIn: ['Flux', 'FamilyShell LLP', 'FlashFlow', 'CodeCollab', 'NeuraSWE'],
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
    appliedIn: ['FlashFlow', 'CodeCollab', 'Flux', 'NeuraSWE', 'Kubernetes OSS'],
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
    appliedIn: ['LeetCode Knight', 'CodeCollab', 'Apache Beam', 'NeuraSWE'],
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
