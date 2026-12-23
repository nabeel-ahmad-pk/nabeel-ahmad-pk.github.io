export type FilterId =
  | "ai"
  | "saas"
  | "fullstack"
  | "distributed"
  | "backend"
  | "cloud";

export const projectFilters: { id: FilterId; label: string }[] = [
  { id: "ai", label: "AI & LLM" },
  { id: "saas", label: "SaaS" },
  { id: "fullstack", label: "Full stack" },
  { id: "distributed", label: "Distributed systems" },
  { id: "backend", label: "Backend" },
  { id: "cloud", label: "Cloud" },
];

export type Project = {
  slug: string;
  index: string;
  name: string;
  category: string;
  role: string;
  period: string;
  featured: boolean;
  accent: "lime" | "cyan";
  summary: string;
  headline: string;
  stack: string[];
  tags: string[];
  filters: FilterId[];
  /** Related platform or deployment of another case study. */
  relatedTo?: string;
  /** Illustrative only — shown in case studies that lack verified assets. */
  placeholder?: boolean;
  /** Personal contribution not yet verified against commits and ownership. */
  contributionPending?: boolean;
  scopeNote?: string;
};

export const projects: Project[] = [
  {
    slug: "arii-ai",
    index: "01",
    name: "ARII AI",
    category: "PropTech SaaS / Applied AI",
    role: "Senior Software Engineer",
    period: "2025 — Present",
    featured: true,
    accent: "lime",
    summary:
      "A multi-role property management platform with an in-app AI assistant that answers product questions and runs permission-aware natural-language analytics.",
    headline: "An assistant that cites its sources and cannot invent a table.",
    stack: [
      "Python",
      "Django",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "OpenAI API",
      "BM25",
      "Hybrid Retrieval",
      "RAG",
    ],
    tags: ["LLM agents", "Hybrid RAG", "PropTech"],
    filters: ["ai", "saas", "fullstack", "backend", "cloud"],
    scopeNote:
      "Multi-role platform built by a team. The AI assistant pipeline and analytics layer were my primary contribution.",
  },
  {
    slug: "medicipher",
    index: "02",
    name: "MediCipher",
    category: "Healthcare Technology / Reimbursement SaaS",
    role: "Senior Software Engineer",
    period: "2025 — Present",
    featured: true,
    accent: "cyan",
    summary:
      "A PDPM reimbursement platform for skilled nursing facilities: MDS ingestion, daily weight, whiteboards, billing, exports and administrative reporting.",
    headline: "From complex healthcare data to dependable reimbursement workflows.",
    stack: [
      "Python",
      "FastAPI",
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Stripe",
      "Supabase",
      "Google Cloud Run",
    ],
    tags: ["MDS pipeline", "Stripe billing", "Admin reporting"],
    filters: ["saas", "fullstack", "backend", "cloud"],
    scopeNote:
      "Built with the product team. I worked on the MDS upload pipeline, performance work, billing flows, admin reporting, settings and export surfaces.",
  },
  {
    slug: "block-by-block",
    index: "03",
    name: "Block by Block — SMART System",
    category: "Field Operations SaaS / Workforce Management",
    role: "Software Engineer",
    period: "Documented platform",
    featured: true,
    accent: "lime",
    summary:
      "Statistics Management and Ambassador Reporting Technology: a field operations platform for public-space programs, with an operations portal, mobile field app and customer reporting.",
    headline: "Turning real-world field operations into measurable outcomes.",
    stack: [
      "React",
      "Redux",
      "React Native",
      "Node.js",
      "Express",
      "TypeScript",
      "Sequelize",
      "MySQL",
      "Redis",
      "BullMQ",
      "S3",
      "AWS",
    ],
    tags: ["Field operations", "Mobile sync", "Reporting"],
    filters: ["saas", "fullstack", "distributed", "backend", "cloud"],
    contributionPending: true,
    scopeNote:
      "The supplied documentation describes the product and its architecture. It does not establish individual authorship, so personal contributions stay marked for verification.",
  },
  {
    slug: "cheezious",
    index: "04",
    name: "Cheezious",
    category: "Food Delivery / Distributed Systems",
    role: "Full Stack Developer",
    period: "2022 — 2025",
    featured: true,
    accent: "cyan",
    summary:
      "A food delivery ecosystem spanning customer app, riders, branches, CRM, dispatch, menu configuration, payments and marketing.",
    headline: "Seven surfaces, one order, and a rider on a map.",
    stack: [
      "NestJS",
      "Node.js",
      "React",
      "Next.js",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "AWS",
      "Google Maps",
    ],
    tags: ["Microservices", "Dispatch", "Payments"],
    filters: ["distributed", "fullstack", "backend", "cloud"],
    scopeNote:
      "A multi-team platform. I contributed backend modules, integrations and frontend features. Module scope shown is platform-level, not all mine.",
  },
  {
    slug: "sms-smart",
    index: "05",
    name: "SMS Smart",
    category: "Related deployment / Field operations SaaS",
    role: "Engineering team",
    period: "Related platform",
    featured: false,
    accent: "cyan",
    summary:
      "A related deployment of the SMART System platform. The supplied documentation describes its repositories as near-copies of the Block by Block product under a new name.",
    headline: "The same operational engine, under a different product name.",
    stack: ["React", "React Native", "Node.js", "MySQL", "Redis", "AWS"],
    tags: ["Related platform", "Shared capabilities"],
    filters: ["saas", "fullstack", "backend"],
    relatedTo: "block-by-block",
    scopeNote:
      "No meaningful product difference or independently documented engineering work was found in the supplied material. Read the Block by Block case study for the shared platform, then verify brand differences before publishing separate claims.",
  },
  {
    slug: "legacy-suite",
    index: "06",
    name: "Legacy Suite",
    category: "Digital Assets & Legacy Contacts",
    role: "Frontend / Full Stack",
    period: "2022 — 2025",
    featured: false,
    accent: "cyan",
    summary:
      "A digital assets platform: non-authenticated marketing pages, asset records, recipient assignment and digital wills for legacy contacts.",
    headline: "Interfaces for things people only open once.",
    stack: ["Next.js", "React", "TypeScript"],
    tags: ["Digital assets", "Landing pages"],
    filters: ["fullstack"],
    scopeNote:
      "I built landing pages and asset management interfaces. No blockchain implementation is claimed here.",
  },
  {
    slug: "digital-signage",
    index: "07",
    name: "POS & Inventory",
    category: "Digital Signage POS / Inventory Management",
    role: "Full Stack Developer",
    period: "2022 — 2025",
    featured: false,
    accent: "lime",
    summary:
      "A POS and inventory system with product and category management, live stock tracking, live ordering and order dispatch.",
    headline: "Stock that stays correct while a queue forms behind the counter.",
    stack: ["React", "Redux", "Node.js", "Express.js", "MongoDB"],
    tags: ["POS", "Inventory", "Live orders"],
    filters: ["fullstack", "backend"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function nextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
