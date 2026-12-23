import type { Project } from "./projects";

export type Stage = {
  id: string;
  label: string;
  responsibility: string;
  input: string;
  output: string;
  tech: string[];
};

export type CaseStudy = {
  slug: string;
  viz: "pipeline" | "ingest" | "distributed" | "city" | "placeholder" | "vault" | "inventory";
  headline: string;
  context: string[];
  problem: { title: string; body: string }[];
  responsibilities: string[];
  architecture: { title: string; body: string; stages?: Stage[] };
  implementation: { title: string; body: string }[];
  decisions: { decision: string; tradeoff: string }[];
  challenges: { problem: string; solution: string }[];
  results: { body: string; verified: boolean }[];
  gallery: { title: string; caption: string; kind: "dashboard" | "flow" | "table"; illustrative: true }[];
};

/** Stage descriptions used by the interactive architecture diagrams. */
export const ariiPipeline: Stage[] = [
  {
    id: "input",
    label: "User input",
    responsibility: "Receives a product question or an analytics request from the assistant panel.",
    input: "Message, active role, tenant context",
    output: "Normalized request payload",
    tech: ["React", "Django"],
  },
  {
    id: "guard",
    label: "Input guard",
    responsibility:
      "Rejects empty, oversized, or obviously unsafe input before any model call is paid for.",
    input: "Normalized request",
    output: "Accepted request or early refusal",
    tech: ["Django", "Validation"],
  },
  {
    id: "intent",
    label: "Intent classification",
    responsibility:
      "Decides whether the request is product navigation, how-to, or analytics. The path is chosen here, not improvised later.",
    input: "Accepted request",
    output: "Intent label with confidence",
    tech: ["OpenAI API", "Structured output"],
  },
  {
    id: "policy",
    label: "Policy authorization",
    responsibility:
      "Checks the caller's role against the capability. A tenant cannot reach an owner-only report through the assistant.",
    input: "Intent, user role, tenant",
    output: "Permission decision",
    tech: ["Django", "RBAC"],
  },
  {
    id: "planner",
    label: "Planner",
    responsibility:
      "Turns intent into a concrete plan: retrieval steps for knowledge, or a structured query plan for analytics.",
    input: "Intent, permission, schema summary",
    output: "Executable plan",
    tech: ["LLM", "Redis cache"],
  },
  {
    id: "router",
    label: "Execution router",
    responsibility:
      "Runs the plan on the retrieval path or the analytics path. Failures return a defined message, not a hallucinated answer.",
    input: "Plan",
    output: "Retrieved context or query result set",
    tech: ["Django", "pgvector", "PostgreSQL"],
  },
  {
    id: "respond",
    label: "Response",
    responsibility:
      "Composes the answer with citations for knowledge replies, and a short explanation of the query for analytics.",
    input: "Context or rows",
    output: "Cited answer with sources",
    tech: ["OpenAI API", "Django models"],
  },
];

export const ariiRetrieval: Stage[] = [
  {
    id: "query",
    label: "Query",
    responsibility: "The user question is kept intact and also rewritten for retrieval.",
    input: "User question",
    output: "Search terms plus embedding",
    tech: ["OpenAI embeddings"],
  },
  {
    id: "bm25",
    label: "BM25 search",
    responsibility: "Finds exact product terms, button labels, and identifiers that dense search blurs.",
    input: "Tokenized query",
    output: "Ranked lexical candidates",
    tech: ["BM25", "PostgreSQL"],
  },
  {
    id: "vector",
    label: "Vector search",
    responsibility: "Finds semantically close passages even when the wording differs.",
    input: "Query embedding",
    output: "Ranked semantic candidates",
    tech: ["pgvector"],
  },
  {
    id: "rrf",
    label: "Reciprocal Rank Fusion",
    responsibility: "Merges both ranked lists without pretending their scores are comparable.",
    input: "Two ranked lists",
    output: "Single fused candidate list",
    tech: ["Python"],
  },
  {
    id: "rerank",
    label: "Cross-encoder rerank",
    responsibility: "Re-scores the top candidates against the question for precision the first pass cannot give.",
    input: "Top candidates",
    output: "Reranked shortlist",
    tech: ["Cross-encoder", "OpenAI API"],
  },
  {
    id: "expand",
    label: "Parent-child expansion",
    responsibility:
      "Retrieves a precise child chunk, then expands to its parent so the answer keeps full context.",
    input: "Shortlist",
    output: "Expanded context blocks",
    tech: ["PostgreSQL", "pgvector"],
  },
  {
    id: "cited",
    label: "Cited answer",
    responsibility: "Answers only from the expanded context and shows the sources it used.",
    input: "Context blocks",
    output: "Answer with citations",
    tech: ["LLM", "Django"],
  },
];

/** The four user-facing processing stages of an MDS upload job. */
export const medicipherStages: Stage[] = [
  {
    id: "store",
    label: "Store the original ZIP",
    responsibility:
      "Accepts the MDS archive, checks type and size, and stores the untouched original. Storage is a milestone, not the end of the job.",
    input: "MDS ZIP file",
    output: "Stored archive, job record",
    tech: ["FastAPI", "Object storage"],
  },
  {
    id: "parse",
    label: "Parse and persist MDS",
    responsibility:
      "Reads each assessment from the archive, validates its structure and writes normalized records.",
    input: "Stored archive",
    output: "Persisted MDS assessments",
    tech: ["Python", "FastAPI", "PostgreSQL"],
  },
  {
    id: "weight",
    label: "Calculate and persist Daily Weight",
    responsibility:
      "Calculates the day-based reimbursement ledger and stores it. Reusable lookups are loaded once per job, not once per record.",
    input: "Persisted assessments",
    output: "Daily Weight records",
    tech: ["Python", "PostgreSQL"],
  },
  {
    id: "finalize",
    label: "Whiteboards and finalization",
    responsibility:
      "Builds the whiteboard view and finalizes the job. Stage outcomes may report issues while the overall job still completes.",
    input: "Assessments, weights",
    output: "Final job state with stage outcomes",
    tech: ["FastAPI", "React"],
  },
];

export const medicipherJobStates = [
  {
    id: "in-progress",
    label: "In progress",
    detail: "The job is running. Progress reflects completed stages, not an invented percentage.",
    tone: "lime",
  },
  {
    id: "completed",
    label: "Completed",
    detail: "Every stage finished without warnings. 100% is shown only after a confirmed completed state.",
    tone: "lime",
  },
  {
    id: "issues",
    label: "Completed with issues",
    detail: "Stored results are usable, and some stages carry warnings. The overall job contract is not treated as failed.",
    tone: "cyan",
  },
  {
    id: "cancelled",
    label: "Cancelled",
    detail: "Before server acceptance, cancellation is a browser-side upload abort. After acceptance, the server job continues.",
    tone: "muted",
  },
  {
    id: "error",
    label: "Error",
    detail: "A stage failed and the job stopped. The failure is reported with the stage that produced it.",
    tone: "danger",
  },
] as const;


export const cheeziousStages: Stage[] = [
  {
    id: "customer",
    label: "Customer app",
    responsibility: "Menu browsing, cart, checkout, and live order tracking.",
    input: "Menu, cart, address",
    output: "Order request",
    tech: ["Next.js", "React Query"],
  },
  {
    id: "gateway",
    label: "API gateway",
    responsibility: "Single entry point: authentication, routing, and rate control.",
    input: "Order request",
    output: "Routed service call",
    tech: ["NestJS"],
  },
  {
    id: "orders",
    label: "Orders",
    responsibility: "Order lifecycle and state transitions, from placed to delivered.",
    input: "Order request",
    output: "Order events",
    tech: ["NestJS", "PostgreSQL"],
  },
  {
    id: "dispatch",
    label: "Dispatch",
    responsibility: "Matches orders to riders and branches, with availability as the constraint.",
    input: "Order events, rider state",
    output: "Assignment",
    tech: ["NestJS", "Redis"],
  },
  {
    id: "tracking",
    label: "Tracking",
    responsibility: "Rider and customer location on a map, with polling and cache.",
    input: "Location updates",
    output: "Map position",
    tech: ["Google Maps API", "Redis"],
  },
  {
    id: "payments",
    label: "Payments",
    responsibility: "Third-party payment calls with idempotent confirmation.",
    input: "Payment intent",
    output: "Payment status",
    tech: ["Payment APIs"],
  },
  {
    id: "crm",
    label: "CRM & marketing",
    responsibility: "Customer history, campaigns, and menu configuration from the admin dashboard.",
    input: "Order history",
    output: "Segments, campaign content",
    tech: ["React", "MongoDB"],
  },
];

const commonGallery = (label: string) => [
  {
    title: `${label} — primary workspace`,
    caption: "Illustrative mockup. Not a production screenshot.",
    kind: "dashboard" as const,
    illustrative: true as const,
  },
  {
    title: `${label} — data view`,
    caption: "Illustrative mockup built from the described workflow.",
    kind: "table" as const,
    illustrative: true as const,
  },
  {
    title: `${label} — processing flow`,
    caption: "Illustrative diagram. Reconstructed from engineering notes.",
    kind: "flow" as const,
    illustrative: true as const,
  },
];

export const caseStudies: Record<string, CaseStudy> = {
  "arii-ai": {
    slug: "arii-ai",
    viz: "pipeline",
    headline: "An assistant that answers from sources it can name — and refuses the rest.",
    context: [
      "ARII is a multi-role property management platform. Owners, property managers, tenants, and vendors see different slices of the same data.",
      "Support volume in a product like this is mostly repetition: where is this setting, how do I close a work order, why is this invoice different. The assistant had to handle those questions without becoming a second, unaccountable source of truth.",
      "The analytics side is harder. A property owner asks a question in English. The answer must come from real tables, with the caller's permissions applied, and without handing a model free-form SQL.",
    ],
    problem: [
      {
        title: "Support load scales with roles, not users",
        body: "Each role has its own navigation and its own vocabulary. A help article that works for a manager confuses a tenant. Static documentation was not keeping up with the product.",
      },
      {
        title: "Unsafe analytics is worse than no analytics",
        body: "Letting a model generate SQL against a multi-tenant database risks data leakage and runaway queries. The system needed a planning step with an explicit whitelist and limits.",
      },
      {
        title: "Answers without sources are not usable",
        body: "A property manager will not act on a billing or compliance answer that cannot be checked. Citations were a requirement, not a nice-to-have.",
      },
    ],
    responsibilities: [
      "Contributed to the multi-role property management platform.",
      "Built the in-app AI support assistant on a multi-stage agent pipeline.",
      "Implemented input validation, intent classification, policy authorization, planning, and execution.",
      "Built hybrid retrieval with BM25 and pgvector, fused with Reciprocal Rank Fusion.",
      "Added cross-encoder reranking and parent-child chunk expansion.",
      "Enabled cited responses for product navigation and how-to questions.",
      "Built natural-language analytics with structured query planning.",
      "Added table whitelisting, parameterized queries, and row limits.",
      "Added Redis caching for query plans and chat history.",
      "Persisted conversation history with Django models and a repository layer.",
    ],
    architecture: {
      title: "Two paths, one entry point",
      body: "Every request passes the same guard and authorization gates. Only then does it branch: retrieval for knowledge, structured query planning for analytics. Neither path gives the model direct database access.",
      stages: ariiPipeline,
    },
    implementation: [
      {
        title: "Retrieval that respects both exact terms and meaning",
        body: "Product questions mix exact UI labels with paraphrased intent. BM25 catches the labels. pgvector catches the paraphrase. Reciprocal Rank Fusion merges the two ranked lists by rank position instead of comparing incomparable scores.",
      },
      {
        title: "Reranking and parent-child context",
        body: "A cross-encoder re-scores the fused shortlist. Retrieved child chunks are then expanded to their parent section, so a short answer does not lose the surrounding procedure.",
      },
      {
        title: "Analytics as a plan, not a prompt",
        body: "The model produces a structured plan: which whitelisted table, which columns, which filters, which aggregation. The backend compiles that plan into a parameterized query with a row limit. The model never writes raw SQL.",
      },
      {
        title: "Caching with a purpose",
        body: "Query plans and chat history live in Redis. Repeat questions in an active session avoid full planning, and conversation state does not hit Postgres on every message.",
      },
    ],
    decisions: [
      {
        decision: "Structured query plans instead of generated SQL",
        tradeoff:
          "Less flexible for unusual questions. In exchange, every query is inspectable, whitelisted, parameterized, and bounded before it runs.",
      },
      {
        decision: "Hybrid retrieval instead of vector-only",
        tradeoff:
          "Two indexes to maintain and a fusion step to tune. Vector-only missed exact product terms; BM25-only missed paraphrases.",
      },
      {
        decision: "Policy checks before planning, not after",
        tradeoff:
          "A permission denial costs one classification call. The alternative — discovering the violation during execution — leaks schema knowledge and wastes tokens.",
      },
    ],
    challenges: [
      {
        problem: "Retrieved chunks were precise but incomplete.",
        solution:
          "Parent-child expansion: match on small chunks for accuracy, then return the parent block for context.",
      },
      {
        problem: "Fused rankings were dominated by one retriever.",
        solution:
          "Switched to Reciprocal Rank Fusion so each retriever contributes by rank, and tuned the candidate depth before reranking.",
      },
      {
        problem: "Analytics requests sometimes produced queries over unknown columns.",
        solution:
          "The planner receives a schema summary restricted to whitelisted tables, and the compiler rejects anything outside it.",
      },
    ],
    results: [
      {
        body: "The assistant ships with cited answers for knowledge questions and a bounded analytics path. No performance percentages are claimed here: none were documented.",
        verified: true,
      },
    ],
    gallery: commonGallery("ARII AI"),
  },
  medicipher: {
    slug: "medicipher",
    viz: "ingest",
    headline: "A pipeline that tells the truth about where it is.",
    context: [
      "MediCipher is a healthcare technology platform that helps skilled nursing facility teams process MDS assessments, understand PDPM classifications, monitor daily reimbursement data, manage operations and generate reports.",
      "It is not the facility's MDS vendor and not a general electronic health record. It processes existing MDS exports and presents reimbursement information through one integrated platform.",
      "MDS files arrive as ZIP archives. Reimbursement work depends on those files being processed correctly, and on the team knowing exactly where a job stopped.",
    ],
    problem: [
      {
        title: "Long jobs with no visibility",
        body: "Users could not tell whether a large upload was moving, stuck or failed. They retried, which created duplicate work and duplicate questions.",
      },
      {
        title: "Partial success looked like failure",
        body: "Some archives finish with warnings. Treating that as a plain error hid usable results. Treating it as full success hid the data issues. The job needed outcomes at both levels.",
      },
      {
        title: "Billing changes needed a trail",
        body: "Subscription and payment-method changes are owner-only actions. They had to be gated, logged with audit events and safe to support after the fact.",
      },
    ],
    responsibilities: [
      "Worked on the MDS ZIP ingestion experience and its user-facing flow.",
      "Implemented and refined the four-stage job progress experience.",
      "Implemented stage-outcome reporting, including completed-with-issues, without changing the overall job failure contract.",
      "Improved browser-side upload cancellation so cancelled uploads settle consistently.",
      "Prevented the job tracker from flickering during cancellation and component unmounting.",
      "Added stage-level timing instrumentation for ZIP processing.",
      "Introduced local caching and per-job reuse of Medicaid lookups.",
      "Investigated sequential versus concurrent upload strategies and ran optimization benchmarks.",
      "Established an equivalence-test gate with integration tests to protect classification output.",
      "Added super-admin reports for sign-in activity, user growth, engagement cadence, time to first upload and organization health.",
      "Fixed a UTC-midnight reporting issue for sessions that cross midnight.",
      "Implemented account-owner Autopay, invoice loading, subscription deletion and payment-method checks.",
      "Added feature-flag gating for owner billing routes and audit events for Autopay.",
      "Implemented display settings, read-only role restrictions and team access editing.",
      "Updated profile mutations to use user-specific cache keys.",
      "Improved loading, empty and error states across Whiteboard, Daily Weight and Quality Measures.",
      "Added keyboard accessibility to the Projected Average CMI card.",
      "Implemented PDF, Excel and CSV Whiteboard exports with selectable fields, Medicaid rate columns and projection notes.",
      "Introduced Ruff, Husky checks, Prettier configuration, Dependabot and Cloud Run deployment scripts.",
      "Worked on the move to app.medicipher.com, legacy-host redirects and host-specific Supabase cookie handling.",
    ],
    architecture: {
      title: "Store, parse, weigh, finalize",
      body: "The FastAPI backend owns the job. The Next.js client polls job state and renders four named stages. Storage is the first milestone, not the finish line. Each stage records its own outcome and timing, so warnings and the overall job status stay separate.",
      stages: medicipherStages,
    },
    implementation: [
      {
        title: "Four stages, honest progress",
        body: "Progress is stage completion, not a fabricated percentage. The client shows 100% only after a confirmed completed state. Stage outcomes report partial issues while the job contract keeps its meaning.",
      },
      {
        title: "Instrumentation before optimization",
        body: "Each stage records timing. The slow step was identified from measurements, not guessed. Reusable Medicaid lookups are then loaded once per job instead of re-read per record.",
      },
      {
        title: "Output equivalence as the safety net",
        body: "The optimization was accepted because the processed output matched the previous implementation. Pipeline integration tests compare results, not just exit codes.",
      },
      {
        title: "Exports that match the screen",
        body: "Field selection, Medicaid rate columns and projection notes are shared by print and file export, so a PDF and an Excel file never disagree about what was included.",
      },
    ],
    decisions: [
      {
        decision: "Polling instead of a websocket for job progress",
        tradeoff:
          "Slightly higher request volume. In exchange: simpler failure recovery, no long-lived connection state through proxies, and progress that survives a page reload.",
      },
      {
        decision: "Stage outcomes separate from job status",
        tradeoff:
          "More state to model and test. It keeps completed-with-issues truthful instead of turning every warning into a failure.",
      },
      {
        decision: "Client abort only before server acceptance",
        tradeoff:
          "Less control after acceptance. The UI tells the truth: once the server owns the job, cancellation is no longer a browser action.",
      },
    ],
    challenges: [
      {
        problem: "Large archives made the processing step slow.",
        solution:
          "Stage timing showed repeated reference lookups. Lookups are reused per job, and the change is guarded by output-equivalence tests.",
      },
      {
        problem: "Date-boundary reports under-counted activity.",
        solution: "Reporting windows are normalized to UTC before aggregation, fixing sessions that span midnight.",
      },
      {
        problem: "The tracker flickered when a cancelled upload unmounted.",
        solution:
          "Cancelled uploads now settle to a single terminal state before the component unmounts, so late responses cannot re-open progress.",
      },
    ],
    results: [
      {
        body: "The upload pipeline reports four stages with distinct outcomes, and billing flows carry audit events. No speedup percentage is claimed: the benchmark was internal and is not published here.",
        verified: true,
      },
      {
        body: "Observability work exists on a feature branch in the supplied snapshot. It is not presented as merged production functionality.",
        verified: false,
      },
    ],
    gallery: commonGallery("MediCipher"),
  },
  cheezious: {
    slug: "cheezious",
    viz: "distributed",
    headline: "One order, many services, and a promised delivery time.",
    context: [
      "Cheezious is a food delivery ecosystem: customer ordering, rider operations, branch workflows, CRM, dispatch, menu configuration, and marketing.",
      "The platform is built by multiple teams on a microservices architecture. My work sat across backend modules, third-party integrations, and frontend surfaces.",
      "The scope below is platform-level. It is not a claim that I built every module.",
    ],
    problem: [
      {
        title: "Order state is shared state",
        body: "Customer, branch, and rider all act on the same order. Without clear ownership of transitions, two systems can disagree about whether an order is accepted.",
      },
      {
        title: "Location and payments are external dependencies",
        body: "Google Maps and payment providers fail in ways the platform must absorb: retries, timeouts, and late confirmations.",
      },
      {
        title: "Operations needs to change the menu without a deploy",
        body: "Branch menus, pricing, and marketing content change often. They belong in the admin dashboard, not in code.",
      },
    ],
    responsibilities: [
      "Coordinated contributions across multiple teams.",
      "Worked within the microservices-based architecture.",
      "Built backend modules with NestJS.",
      "Worked with PostgreSQL, MongoDB, and Redis.",
      "Integrated third-party payment APIs.",
      "Integrated Google Maps for rider and customer tracking.",
      "Contributed to the admin dashboard and the public website.",
      "Built frontend functionality with React, Next.js, React Query, and Axios.",
      "Enabled dynamic content management through the admin dashboard.",
    ],
    architecture: {
      title: "Services around an order",
      body: "An API gateway fronts the services. Orders own the lifecycle, dispatch owns assignment, tracking owns position, payments own confirmation, and CRM owns history. Postgres, Mongo, and Redis sit behind them for different access patterns.",
      stages: cheeziousStages,
    },
    implementation: [
      {
        title: "NestJS modules with clear boundaries",
        body: "Each module exposes a service contract. Controllers stay thin; domain logic sits in providers that other modules can call without reaching into internals.",
      },
      {
        title: "Different stores for different shapes",
        body: "Relational order and transaction data in PostgreSQL. Flexible menu and content documents in MongoDB. Rider availability and hot reads in Redis.",
      },
      {
        title: "Frontend data as server state",
        body: "React Query handles caching, refetching, and polling for order and rider status. Components read from a cache that has an explicit staleness policy, not from ad-hoc effects.",
      },
    ],
    decisions: [
      {
        decision: "Keep service boundaries aligned with teams",
        tradeoff:
          "Some duplication across services. In exchange, teams deploy independently without coordinating a shared release.",
      },
      {
        decision: "Cache rider state in Redis",
        tradeoff:
          "Cache invalidation work. Dispatch reads location far more often than it writes it.",
      },
    ],
    challenges: [
      {
        problem: "Payment confirmations can arrive late or twice.",
        solution:
          "Confirmation handlers are idempotent and keyed on the provider reference, so a retry does not create a second successful payment.",
      },
      {
        problem: "Live tracking created repeated reads for the same rider.",
        solution: "Recent positions are cached in Redis with a short TTL.",
      },
    ],
    results: [
      {
        body: "The platform serves ordering, dispatch, and operations surfaces across the described modules. No user, order, or revenue figures are claimed here.",
        verified: true,
      },
    ],
    gallery: commonGallery("Cheezious"),
  },
  "sms-smart": {
    slug: "sms-smart",
    viz: "city",
    headline: "The same operational engine, under a different product name.",
    context: [
      "The supplied documentation describes smssmart-web, smssmart-app and smssmart-mobile as near-copies of the corresponding Block by Block repositories under a new product name.",
      "Because the capabilities overlap, the platform story belongs in the Block by Block case study. This page exists so a visitor who searches for SMS Smart finds an honest answer instead of a duplicated story.",
      "No meaningful product difference or independently documented engineering work was found in the material provided.",
    ],
    problem: [
      {
        title: "Two brands, one platform",
        body: "Writing a second case study from the same functionality would double the claims without adding evidence.",
      },
      {
        title: "Brand differences must be verified",
        body: "A deployment can diverge over time. Screenshots, feature flags and release notes should establish any differences before they are published.",
      },
    ],
    responsibilities: [
      "Shared capabilities are documented once in the Block by Block case study.",
      "No separate personal contribution is claimed for this deployment.",
      "Repository ownership and commit history still require review.",
    ],
    architecture: {
      title: "Shared architecture",
      body: "The deployment follows the same web portal, mobile app, API and reporting architecture described in the Block by Block case study. The demos on this page use fictional data.",
    },
    implementation: [
      {
        title: "Shared visual components",
        body: "The same interactive demonstrations are reused here rather than reimplemented, which keeps behaviour and labels consistent across both brands.",
      },
    ],
    decisions: [
      {
        decision: "One platform case study, one related deployment",
        tradeoff:
          "Fewer pages. In exchange, the portfolio does not inflate the project count or repeat the same claims.",
      },
    ],
    challenges: [],
    results: [
      {
        body: "Presented as a related deployment. Publish separate outcomes only when independently verified.",
        verified: false,
      },
    ],
    gallery: [],
  },
  "block-by-block": {
    slug: "block-by-block",
    viz: "city",
    headline: "Turning real-world field operations into measurable outcomes.",
    context: [
      "Block by Block operates Ambassador programs for public spaces. Teams clean, welcome visitors, support safety, do outreach, and carry out landscaping and operations work.",
      "Customers include downtown districts, business improvement districts, municipalities, transit systems, parks and college campuses. They purchase Ambassador hours and need operational proof that the work happened.",
      "The SMART System — Statistics Management and Ambassador Reporting Technology — is the platform around that proof: programs, zones, shifts, tasks, field records, statistics and customer reports.",
      "It is not ordinary task management. The product's value is the chain from a field worker's record to a customer-facing report.",
    ],
    problem: [
      {
        title: "Field work is invisible until it is recorded",
        body: "Cleaning a block leaves no ticket behind. The platform has to capture countable activity at the moment of work, on a phone, often with poor signal.",
      },
      {
        title: "Reporting is the product",
        body: "A customer buys hours. Statistics and reports are how those hours become accountable, so report generation cannot be an afterthought.",
      },
      {
        title: "Many surfaces, one operational truth",
        body: "A web portal, a mobile app, public forms and separate web and app APIs all touch the same operational data. Boundaries must be explicit.",
      },
    ],
    responsibilities: [
      "Product and architecture context comes from the supplied platform documentation.",
      "The operations portal is built with React and Redux.",
      "The field application is built with React Native.",
      "Web and app APIs use Node.js, Express and TypeScript with Sequelize.",
      "MySQL is the primary operational store, with a separate database for geo-logs.",
      "Redis and BullMQ run background work such as report generation and geo-log processing.",
      "S3 stores media and generated documents, with GPS and map integrations in the field flow.",
      "SMS Smart is documented as a related deployment of the same platform, not a second story.",
      "My individual contribution is marked for verification against commits, issues and ownership before first-person claims are published.",
    ],
    architecture: {
      title: "Two entry paths, one operational core",
      body: "The web portal and mobile app do not share an API. Each has its own management API, and both reach the same operational data. Geo-logs live in a separate database because their write pattern is different. Background workers handle report generation, geo-log processing and scheduled operations.",
    },
    implementation: [
      {
        title: "The domain model carries the product",
        body: "A program is the tenant boundary. Zones sit inside it. Ambassadors work shifts, complete tasks and record countable subtasks as work records, which become statistics and reports.",
      },
      {
        title: "Offline-first field capture",
        body: "A record can be created without a connection, stored locally, and submitted when the user starts a sync. The workflow does not pretend that synchronization is automatic if it is not.",
      },
      {
        title: "Reporting from stored records",
        body: "Reports are built from statistics rather than live field tables. That keeps customer-facing output stable while operations continue to change underneath.",
      },
      {
        title: "Separate APIs for separate clients",
        body: "The mobile client has different payloads, auth context and sync behaviour from the portal. Separate APIs keep each contract small instead of growing one endpoint for every caller.",
      },
    ],
    decisions: [
      {
        decision: "Program as the tenant boundary",
        tradeoff:
          "Every query carries a program scope. In exchange, permissions, reporting and data isolation follow one clear line.",
      },
      {
        decision: "Separate geo-log database",
        tradeoff:
          "One more store to operate. Location writes are high-volume and low-value individually; isolating them protects the operational database.",
      },
      {
        decision: "Manual sync action",
        tradeoff:
          "One extra tap for the field worker. The user stays in control of when queued work leaves the device, and the UI can report the result honestly.",
      },
    ],
    challenges: [
      {
        problem: "Ambassadors work where signal is poor.",
        solution:
          "Entries are created locally first and queued for submission, with sync state visible on the device.",
      },
      {
        problem: "Customers need different report shapes.",
        solution:
          "The report builder composes sections and fields over stored statistics, then exports to PDF or CSV.",
      },
      {
        problem: "Portal and mobile requirements diverge.",
        solution:
          "Separate management APIs share the operational database rather than one API serving both clients.",
      },
    ],
    results: [
      {
        body: "The platform documents a web portal, a React Native field app, separate management APIs, a reporting engine and offline-first work capture. All values on this page are fictional demonstrations.",
        verified: true,
      },
      {
        body: "Personal contribution is not claimed until it is verified against repository history.",
        verified: false,
      },
    ],
    gallery: [],
  },
  "legacy-suite": {
    slug: "legacy-suite",
    viz: "vault",
    headline: "Assets that outlive the account that holds them.",
    context: [
      "Legacy Suite manages digital assets and smart-contract-related workflows, including digital wills for legacy contacts.",
      "I built non-authenticated marketing pages in Next.js and worked on the digital asset management interfaces in React and Next.js.",
      "No specific blockchain implementation is claimed here: the brief does not verify one.",
    ],
    problem: [
      {
        title: "Access is the hard part",
        body: "Digital assets are only useful to a legacy contact if the path to them is clear, permissioned, and does not break when the original owner is gone.",
      },
      {
        title: "Public pages and private tools share one product",
        body: "The marketing surface must load fast for anyone, while the management interface needs structure and state.",
      },
    ],
    responsibilities: [
      "Developed non-authenticated landing pages using Next.js.",
      "Worked on the digital assets management system.",
      "Contributed to digital wills for legacy contacts.",
      "Developed interfaces using React and Next.js.",
      "Improved the digital asset management experience.",
    ],
    architecture: {
      title: "Public shell, private workspace",
      body: "Static-first landing routes render without auth. The asset and will workspace sits behind the session, with structured records and explicit recipient assignment.",
    },
    implementation: [
      {
        title: "Static rendering where nothing is personal",
        body: "Landing pages carry no session data, so they can be rendered ahead of time and delivered from the edge.",
      },
      {
        title: "Asset records with recipients",
        body: "An asset is not only a value; it is a value plus who can reach it and under which condition. The interface makes the recipient the visible part of the record.",
      },
    ],
    decisions: [
      {
        decision: "Keep public marketing routes outside the authenticated shell",
        tradeoff:
          "Two layout trees. In exchange, the public pages stay fast and indexable.",
      },
    ],
    challenges: [
      {
        problem: "Legacy flows are infrequent, so users do not learn the interface.",
        solution: "Interfaces lead with plain-language status and the next required action.",
      },
    ],
    results: [
      {
        body: "Landing pages and asset management interfaces shipped. No asset volume or customer numbers are claimed.",
        verified: true,
      },
    ],
    gallery: commonGallery("Legacy Suite"),
  },
  "digital-signage": {
    slug: "digital-signage",
    viz: "inventory",
    headline: "Live stock, live orders, one screen at the counter.",
    context: [
      "A POS and inventory system for digital signage: product and category management, real-time stock tracking, and order dispatching.",
      "Built with React and Redux on the client, Node.js and Express.js on the server, MongoDB for storage.",
    ],
    problem: [
      {
        title: "Stock and orders are the same number",
        body: "Selling an item and decrementing its stock must not be two independent actions that drift apart.",
      },
      {
        title: "The counter cannot wait for a spinner",
        body: "Order entry has to stay responsive while stock updates arrive.",
      },
    ],
    responsibilities: [
      "Built interfaces using React and Redux.",
      "Developed backend functionality using Node.js and Express.js.",
      "Worked with MongoDB.",
      "Implemented live ordering functionality.",
      "Contributed to front-end and back-end integration.",
    ],
    architecture: {
      title: "Thin client, explicit state",
      body: "Redux holds the product catalog, categories, and cart. Express exposes product, stock, and order endpoints backed by MongoDB. Order creation and stock decrement happen in one server-side operation.",
    },
    implementation: [
      {
        title: "State that matches the domain",
        body: "Catalog, cart, and order history are separate slices. The cart never owns stock; it only requests a reservation at checkout.",
      },
      {
        title: "Server-side stock decrement",
        body: "The order endpoint validates availability and decrements in the same request, so two terminals cannot sell the last unit twice.",
      },
    ],
    decisions: [
      {
        decision: "Redux for catalog and cart",
        tradeoff:
          "More ceremony than local state. Multiple screens and terminals need one predictable view of the cart and catalog.",
      },
    ],
    challenges: [
      {
        problem: "Stock changed while a product page was open.",
        solution: "Availability is validated at checkout, and the UI reflects the server's answer rather than the cached value.",
      },
    ],
    results: [
      {
        body: "Live ordering and inventory views shipped with the described stack. No sales or uptime figures are claimed.",
        verified: true,
      },
    ],
    gallery: commonGallery("Digital Signage POS"),
  },
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies[slug];
}

export type { Project };
