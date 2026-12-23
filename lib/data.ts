export type Domain = {
  id: string;
  title: string;
  short: string;
  summary: string;
  angle: number;
  items: { name: string; note: string; core?: boolean }[];
};

export const profile = {
  name: "Nabeel Ahmad",
  role: "Senior Software Engineer",
  location: "Lahore, Pakistan",
  email: "nahmadbeel13@gmail.com",
  phone: "+92 336 4300564",
  github: "https://github.com/nahmad-cc",
  // Set a verified LinkedIn URL here to show the link. It stays hidden while null.
  linkedin: null as string | null,
  availability: {
    // Configurable: change to false to show "SELECT PROJECTS ONLY".
    open: true,
    label: "Open to senior engineering roles",
  },
  tagline: "Building intelligent products. Engineering systems that scale.",
  heroHeadline: ["I ENGINEER THE SYSTEMS", "BEHIND THE IDEAS."],
  heroSub:
    "Senior Software Engineer building intelligent applications, scalable SaaS platforms, and production-ready systems.",
  intro:
    "I'm a Senior Software Engineer with 4+ years of experience designing, building and improving real-world software products.",
  introBody: [
    "My work spans full-stack engineering, backend systems, AI-powered applications and cloud infrastructure.",
    "I enjoy understanding how products work as complete systems — from business requirements and architecture to implementation, testing, performance and production reliability.",
  ],
  stats: [
    { value: 4, suffix: "+", label: "Years of experience" },
    { value: 5, suffix: "–6", label: "Developers led" },
    { value: 0, suffix: "", label: "Full stack + AI + systems", display: "Full stack" },
    { value: 0, suffix: "", label: "BS Computer Science", display: "BS CS" },
  ],
  // Optional metrics stay hidden until verified. Set value to a number to show it.
  hiddenMetrics: [
    { key: "users", label: "Active users", value: null },
    { key: "revenue", label: "Revenue impact", value: null },
    { key: "clients", label: "Clients served", value: null },
  ],
};

export const domains: Domain[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    short: "Interfaces",
    summary:
      "Product surfaces built for real users: design systems, data-heavy dashboards, and state that stays correct under load.",
    angle: -90,
    items: [
      { name: "React.js", note: "Component architecture for large, multi-role products.", core: true },
      { name: "Next.js", note: "App Router, server rendering, and route-level data fetching.", core: true },
      { name: "TypeScript", note: "Typed contracts across UI, API clients, and shared models." },
      { name: "JavaScript", note: "Modern ES modules and browser APIs." },
      { name: "Redux", note: "Predictable state for POS and inventory workflows." },
      { name: "TanStack Query", note: "Server-state caching, polling, and cache invalidation." },
      { name: "Tailwind CSS", note: "Token-driven utility styling at scale." },
      { name: "Material UI", note: "Enterprise component foundations." },
      { name: "Ant Design", note: "Data tables and admin patterns." },
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    short: "Services",
    summary:
      "APIs and services designed for change: clear boundaries, explicit contracts, and predictable failure modes.",
    angle: -30,
    items: [
      { name: "Node.js", note: "Runtime for API and integration services.", core: true },
      { name: "NestJS", note: "Modular services with dependency injection and guards.", core: true },
      { name: "Express.js", note: "Focused HTTP services and webhooks." },
      { name: "Python", note: "Data, AI, and processing pipelines.", core: true },
      { name: "FastAPI", note: "Async APIs and background job orchestration.", core: true },
      { name: "Django", note: "Domain models, admin tooling, and migrations.", core: true },
      { name: "Django REST Framework", note: "Serializers, permissions, and versioned APIs." },
      { name: "REST APIs", note: "Resource design, pagination, and error contracts." },
      { name: "Microservices", note: "Service boundaries for multi-team platforms." },
      { name: "Serverless Architecture", note: "Event-driven functions with managed scaling." },
    ],
  },
  {
    id: "ai",
    title: "AI & LLM Engineering",
    short: "Intelligence",
    summary:
      "Applied retrieval and agent design where answers must be grounded, cited, authorized, and safe to execute.",
    angle: 30,
    items: [
      { name: "Retrieval-Augmented Generation", note: "Grounded answers over product knowledge.", core: true },
      { name: "LLM Agents", note: "Plan, route, execute — with explicit guardrails.", core: true },
      { name: "Multi-stage AI Pipelines", note: "Validation, intent, policy, planning, execution.", core: true },
      { name: "Prompt Engineering", note: "Task-scoped prompts with structured output." },
      { name: "Intent Classification", note: "Route each request to the right capability." },
      { name: "OpenAI API", note: "Chat, embedding, and reranking calls behind adapters." },
      { name: "Embeddings", note: "Dense vectors for semantic retrieval." },
      { name: "Vector Search", note: "Approximate nearest-neighbour over pgvector." },
      { name: "pgvector", note: "Vector storage next to relational data.", core: true },
      { name: "BM25", note: "Lexical ranking for exact terms and identifiers." },
      { name: "Hybrid Retrieval", note: "Lexical plus semantic candidates, merged." },
      { name: "Cross-Encoder Reranking", note: "Re-score top candidates for precision." },
      { name: "NL to Structured Queries", note: "Natural language analytics without free-form SQL." },
      { name: "Guardrails & Input Validation", note: "Whitelists, limits, and policy checks." },
    ],
  },
  {
    id: "data",
    title: "Databases & Data",
    short: "Storage",
    summary:
      "Schema and query design where correctness and latency both matter. Indexes chosen from access patterns, not habit.",
    angle: 90,
    items: [
      { name: "PostgreSQL", note: "Primary relational store and analytics source.", core: true },
      { name: "MongoDB", note: "Document storage for flexible catalog and content data." },
      { name: "MySQL", note: "Relational workloads and legacy integrations." },
      { name: "Redis", note: "Query-plan caching, chat state, and hot reads.", core: true },
      { name: "Firebase", note: "Auth and realtime client features." },
      { name: "Supabase", note: "Managed Postgres and storage." },
      { name: "pgvector", note: "Embedding tables with index tuning." },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    short: "Operations",
    summary:
      "Deployment as an engineering concern: reproducible builds, observable services, and recovery paths that work.",
    angle: 150,
    items: [
      { name: "AWS", note: "Core cloud platform.", core: true },
      { name: "ECS", note: "Containerized service deployment." },
      { name: "EC2", note: "Long-running workloads and workers." },
      { name: "RDS", note: "Managed PostgreSQL with backups." },
      { name: "S3", note: "Asset and export storage." },
      { name: "CloudWatch", note: "Logs, metrics, and alarms." },
      { name: "Docker", note: "Repeatable local and CI environments.", core: true },
      { name: "GitHub Actions", note: "Build, test, and release automation.", core: true },
      { name: "CI/CD", note: "Small, reversible production changes." },
      { name: "Google Cloud Run", note: "Serverless container hosting." },
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Practice",
    short: "Systems",
    summary:
      "The part that does not fit in a framework: boundaries, trade-offs, review culture, and ownership of production.",
    angle: 210,
    items: [
      { name: "System Design", note: "Boundaries drawn from domain and failure modes.", core: true },
      { name: "Distributed Systems", note: "Idempotency, retries, and consistency choices." },
      { name: "API Design", note: "Contracts that survive versioning." },
      { name: "Code Reviews", note: "Review as knowledge transfer, not gatekeeping.", core: true },
      { name: "Technical Leadership", note: "Lead 5–6 engineers; own delivery quality.", core: true },
      { name: "Test Automation", note: "Integration tests around risky pipelines." },
      { name: "Performance Optimization", note: "Instrument first, then remove the real cost.", core: true },
      { name: "Agile Development", note: "Short cycles with client-facing demos." },
    ],
  },
];

export const experience = [
  {
    company: "Coding Cops",
    role: "Senior Software Engineer",
    period: "March 2025 – Present",
    current: true,
    summary:
      "Senior engineer and team lead on client SaaS products. Own quality, architecture input, and delivery.",
    points: [
      "Lead a team of 5–6 developers.",
      "Own code quality and conduct code reviews.",
      "Mentor engineers and support their growth.",
      "Participate in technical discussions with clients.",
      "Gather requirements and design technical solutions.",
      "Build full-stack SaaS applications and APIs.",
      "Contribute to CI/CD and automated testing.",
    ],
    work: ["ARII AI", "MediCipher"],
    stack: ["Python", "Django", "FastAPI", "React", "Next.js", "PostgreSQL"],
  },
  {
    company: "Frizhub",
    role: "Full Stack Developer (MERN)",
    period: "June 2022 – February 2025",
    current: false,
    summary:
      "Full-stack product work across food delivery, commerce, and internal platforms — from UI to APIs to integrations.",
    points: [
      "Designed and developed front-end interfaces.",
      "Developed backend APIs using NestJS, Express.js, and Node.js.",
      "Built and optimized web applications.",
      "Integrated frontend and backend systems.",
      "Worked with clients and engineering teams.",
      "Contributed to the Cheezious platform and other products.",
    ],
    work: ["Cheezious", "Legacy Suite", "Digital Signage POS"],
    stack: ["NestJS", "Node.js", "React", "Next.js", "MongoDB", "Redis"],
  },
];

export const education = {
  degree: "Bachelor of Science in Computer Science",
  school: "University of Gujrat, Lahore Sub Campus",
  period: "October 2017 – December 2021",
};

export const certifications = [
  { name: "Cloud Computing Fundamentals", issuer: "Google Cloud Computing", date: "February 2024" },
  { name: "Infrastructure in Google Cloud", issuer: "Google Cloud Computing", date: "February 2024" },
  { name: "Networking", issuer: "Google Cloud Computing", date: "February 2024" },
  { name: "Web and Mobile Application Development", issuer: "Corvit Systems", date: "January – June 2021" },
];

export const principles = [
  {
    statement: "Good software solves problems. Great software anticipates them.",
    note: "Requirements describe today. Design for the query that arrives in six months.",
  },
  {
    statement: "Architecture is about making complexity manageable.",
    note: "Every boundary should earn its cost in clarity.",
  },
  {
    statement: "Performance is a feature.",
    note: "Instrument the pipeline before you optimize it.",
  },
  {
    statement: "Building for production changes how you think.",
    note: "Retries, rollbacks, and migrations are part of the design, not the cleanup.",
  },
];
