import { PDFDocument, PDFString, StandardFonts, rgb } from "pdf-lib";
import { mkdir, writeFile } from "node:fs/promises";

const INK = rgb(0.08, 0.09, 0.11);
const MUTED = rgb(0.36, 0.39, 0.43);
const LIME = rgb(0.48, 0.74, 0.18);
const RULE = rgb(0.85, 0.87, 0.88);

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const M = 50;
const WIDTH = PAGE_W - M * 2;
const FOOT_Y = M - 18;

const doc = await PDFDocument.create();
doc.setTitle("Nabeel Ahmad — Senior Software Engineer");
doc.setAuthor("Nabeel Ahmad");
doc.setSubject("Senior Software Engineer — Full Stack (Next.js, Node.js, Python) — AI and RAG Systems");
doc.setKeywords(["Full Stack", "Next.js", "Node.js", "Python", "AI", "RAG", "SaaS", "FastAPI", "Django"]);
doc.setLanguage("en");

const roman = await doc.embedFont(StandardFonts.Helvetica);
const bold = await doc.embedFont(StandardFonts.HelveticaBold);
const mono = await doc.embedFont(StandardFonts.Courier);

let page = doc.addPage([PAGE_W, PAGE_H]);
let y = PAGE_H - M;

function footer() {
  const label = "Nabeel Ahmad — Senior Software Engineer";
  const size = 7.5;
  page.drawText(label, { x: M, y: FOOT_Y, size, font: roman, color: MUTED });
  const num = String(doc.getPageCount());
  const nw = roman.widthOfTextAtSize(num, size);
  page.drawText(num, { x: PAGE_W - M - nw, y: FOOT_Y, size, font: roman, color: MUTED });
}

function newPage() {
  footer();
  page = doc.addPage([PAGE_W, PAGE_H]);
  y = PAGE_H - M;
}

function wrap(text, font, size, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function ensure(space) {
  if (y - space < M + 10) newPage();
}

function text(str, { font = roman, size = 9.3, color = INK, x = M, gap = 12.5 } = {}) {
  ensure(gap);
  page.drawText(str, { x, y: y - size, size, font, color });
  y -= gap;
}

function addLink(x, baselineY, width, size, url) {
  const annot = doc.context.obj({
    Type: "Annot",
    Subtype: "Link",
    Rect: [x - 1, baselineY - 2.5, x + width + 1, baselineY + size + 1],
    Border: [0, 0, 0],
    A: { Type: "Action", S: "URI", URI: PDFString.of(url) },
  });
  page.node.addAnnot(doc.context.register(annot));
}

function paragraph(str, { size = 9.2, color = INK, gap = 12.5, font = roman } = {}) {
  for (const line of wrap(str, font, size, WIDTH)) text(line, { size, color, gap, font });
}

function labeled(label, str, { size = 8.9, gap = 12 } = {}) {
  const labelText = `${label}: `;
  const firstIndent = bold.widthOfTextAtSize(labelText, size);
  const lines = wrap(str, roman, size, WIDTH - firstIndent);
  lines.forEach((line, i) => {
    ensure(gap);
    if (i === 0) {
      page.drawText(labelText, { x: M, y: y - size, size, font: bold, color: INK });
    }
    page.drawText(line, { x: M + firstIndent, y: y - size, size, font: roman, color: INK });
    y -= gap;
  });
}

function heading(str) {
  ensure(48);
  y -= 16;
  page.drawText(str.toUpperCase(), { x: M, y, size: 8, font: mono, color: LIME });
  y -= 6;
  page.drawLine({ start: { x: M, y }, end: { x: PAGE_W - M, y }, thickness: 0.7, color: RULE });
  y -= 12;
}

function subheading(str, { gap = 13 } = {}) {
  ensure(gap + 4);
  y -= 2;
  text(str, { font: bold, size: 10, gap });
}

function meta(str) {
  text(str, { size: 8.2, color: MUTED, gap: 12 });
}

function bullet(str, { size = 8.7, gap = 11.5, url = null } = {}) {
  const indent = 12;
  const lines = wrap(str, roman, size, WIDTH - indent);
  ensure(lines.length * gap + 2);
  page.drawCircle({ x: M + 2.5, y: y - size + 2.6, size: 1.25, color: LIME });
  lines.forEach((line, i) => {
    ensure(gap);
    page.drawText(line, { x: M + indent, y: y - size, size, font: roman, color: INK });
    if (url) addLink(M + indent, y - size, roman.widthOfTextAtSize(line, size), size, url);
    y -= i === lines.length - 1 ? gap : gap - 0.6;
  });
}

// ---------- Header ----------
page.drawText("NABEEL AHMAD", { x: M, y: y - 24, size: 25, font: bold, color: INK });
y -= 38;
page.drawText("SENIOR SOFTWARE ENGINEER  |  FULL STACK (NEXT.JS, NODE.JS, PYTHON)  |  AI AND RAG SYSTEMS", {
  x: M,
  y,
  size: 7.6,
  font: mono,
  color: LIME,
});
y -= 16;

// Contact row: location | phone | clickable email | clickable GitHub | clickable LinkedIn
{
  const size = 8.2;
  const baseline = y - size;
  let x = M;
  const drawPlain = (str) => {
    page.drawText(str, { x, y: baseline, size, font: roman, color: MUTED });
    x += roman.widthOfTextAtSize(str, size);
  };
  const drawLink = (str, url) => {
    const w = roman.widthOfTextAtSize(str, size);
    page.drawText(str, { x, y: baseline, size, font: roman, color: INK });
    page.drawLine({ start: { x, y: baseline - 2.2 }, end: { x: x + w, y: baseline - 2.2 }, thickness: 0.5, color: LIME });
    addLink(x, baseline, w, size, url);
    x += w;
  };
  drawPlain("Lahore, Pakistan  |  +92 336 4300564  |  ");
  drawLink("nahmadbeel13@gmail.com", "mailto:nahmadbeel13@gmail.com");
  drawPlain("  |  ");
  drawLink("github.com/nabeel-ahmad-pk", "https://github.com/nabeel-ahmad-pk");
  drawPlain("  |  ");
  drawLink("linkedin.com/in/nahmad13", "https://www.linkedin.com/in/nahmad13/");
  y -= 14;
}

page.drawLine({ start: { x: M, y }, end: { x: PAGE_W - M, y }, thickness: 1.4, color: INK });
y -= 16;

// ---------- Summary ----------
heading("Summary");
paragraph(
  "Senior Software Engineer with 4+ years of experience building full-stack and microservices-based products with React, Next.js, Node.js, Nest.js and Python (FastAPI, Django) on AWS. Leads a team of 5-6 developers, owns code quality and CI/CD, and works directly with clients from requirements to delivery. Strong in applied AI: builds LLM-powered agents, RAG pipelines and natural-language analytics, including an AI support assistant for a PropTech SaaS platform, and has shipped production features for a HIPAA-regulated healthcare reimbursement platform.",
  { size: 9.2, gap: 12.5 }
);

// ---------- Skills ----------
heading("Skills");
const skillGroups = [
  ["Languages", "JavaScript, TypeScript, Python, SQL"],
  ["Frontend", "React.js, Next.js, Redux, React Query, Axios, Tailwind CSS, Material UI, Ant Design"],
  ["Backend", "Node.js, Nest.js, Express.js, FastAPI, Django, Django REST Framework, RESTful APIs, Microservices, Serverless"],
  ["Databases", "PostgreSQL, MySQL, MongoDB, Redis, pgvector, Firebase"],
  ["Cloud and DevOps", "AWS (EC2, ECS, RDS, S3, CloudWatch, CodeBuild, CodePipeline), Docker, GitHub Actions, CI/CD, Git, GitHub"],
  ["Tools and Integrations", "Supabase, Stripe, TanStack Query, Google Cloud Run, Jest, Pytest"],
  ["AI and LLM", "Retrieval-Augmented Generation (RAG), LLM agents and multi-step pipelines, prompt engineering, intent classification, natural-language-to-structured-query, OpenAI API (GPT-4o mini, GPT-4.1 mini), text embeddings (sentence-transformers), vector search (pgvector), hybrid search (BM25), cross-encoder reranking, guardrails and input validation, query plan caching"],
  ["Practices", "Agile, code review, mentoring, system design, test automation, client communication"],
];
for (const [label, value] of skillGroups) labeled(label, value, { size: 8.8, gap: 11.8 });

// ---------- Experience ----------
heading("Experience");
subheading("Senior Software Engineer — Coding Cops");
meta("March 2025 – Present  |  Lahore, Pakistan");
[
  "Lead a team of 5-6 developers building full-stack web applications for clients; oversee code quality, conduct code reviews and mentor engineers on best practices.",
  "Work directly with clients on technical discussions, requirement gathering and solution design; deliver projects on schedule using Agile methodologies.",
  "Build RESTful APIs and integrate CI/CD pipelines (GitHub Actions, Docker) while maintaining high test coverage.",
].forEach((b) => bullet(b));

text("Project: ARII AI — PropTech SaaS", { font: bold, size: 9.2, gap: 11.5 });
y -= 1;
[
  "Contributed to a multi-role property management platform for owners, property managers, tenants and vendors.",
  "Built an in-app AI support assistant as a multi-stage agent pipeline: input guard, intent classification, policy authorization, planner, then RAG or analytics execution.",
  "Implemented a hybrid RAG pipeline with BM25 and pgvector search, reciprocal rank fusion, cross-encoder reranking and parent-child chunk expansion, answering how-to and navigation questions with cited sources.",
  "Built a natural-language analytics path in which the LLM produces a structured query plan that is validated against a table whitelist and executed with parameterized queries and row limits.",
  "Designed prompts and guardrails for a two-tier intent classifier (pattern matching, then LLM) with input validation and policy authorization to block unsupported or unauthorized requests.",
  "Added Redis caching for query plans and chat history, and persisted conversation history through Django models and a repository layer.",
].forEach((b) => bullet(b));

text("Project: MediCipher — PDPM Reimbursement Platform for Skilled Nursing Facilities", { font: bold, size: 9.2, gap: 11.5 });
y -= 1;
[
  "Built the MDS ZIP upload flow and a four-stage job progress tracker backed by FastAPI job polling, with accurate cancel, completion and completed-with-issues states.",
  "Reduced ZIP-to-database processing time with stage timing instrumentation and per-job lookup reuse, protected by an equivalence test gate and an upload pipeline integration test suite so faster runs cannot change classification output.",
  "Implemented Stripe billing for organization owners: Autopay, invoices, subscription management and payment-method checks, with feature-flag gating and audit events.",
  "Built super-admin reports on sign-in activity, user growth, time to first upload and organization health, and fixed UTC date-boundary bugs in reporting.",
  "Delivered Whiteboard export to PDF, Excel and CSV and projection notes, and added loading, error and keyboard-accessibility states across the Whiteboard, Daily Weight and Quality Measures pages.",
  "Implemented role-based settings (display settings, read-only role, team access editing) and led the production move to app.medicipher.com while keeping legacy Chrome extension paths working.",
].forEach((b) => bullet(b));

y -= 4;
subheading("Full Stack Developer (MERN) — Frizhub");
meta("June 2022 – February 2025  |  Lahore, Pakistan");
[
  "Designed and developed responsive front-end interfaces for multiple projects using React.js, Next.js, Material UI, Ant Design and Tailwind CSS.",
  "Developed server-side APIs with Nest.js, Express.js and Node.js; implemented new features, optimized performance and wrote tests.",
  "Ensured seamless front-end and back-end integration and maintained application security; collaborated closely with team members and clients.",
].forEach((b) => bullet(b));

text("Project: Cheezious — Food Delivery Platform", { font: bold, size: 9.2, gap: 11.5 });
y -= 1;
[
  "Coordinated multiple teams on a microservices-based food delivery platform covering CRM, orders, riders, branches, customers, auto and multi dispatch, menu configuration and marketing modules.",
  "Implemented microservices with Nest.js, PostgreSQL, MongoDB and Redis; integrated third-party payment APIs and Google Maps APIs for rider and customer tracking.",
  "Built the admin dashboard and website frontend with React.js, Next.js, React Query and Axios, including dynamic content management from the admin dashboard.",
].forEach((b) => bullet(b));

// ---------- Education ----------
heading("Education");
text("Bachelor of Science in Computer Science", { font: bold, size: 9.5, gap: 12 });
text("University of Gujrat, Lahore Sub Campus  |  October 2017 – December 2021", { size: 8.4, color: MUTED, gap: 12 });

// ---------- Certifications ----------
heading("Certifications");
const BADGES = "https://www.cloudskillsboost.google/public_profiles/e835a3e6-75ae-4128-bb7e-b9d108a5e938/badges";
[
  ["Google Cloud Computing: Cloud Computing Fundamentals — February 2024", `${BADGES}/7946235`],
  ["Google Cloud Computing: Infrastructure in Google Cloud — February 2024", `${BADGES}/7949712`],
  ["Google Cloud Computing: Networking — February 2024", `${BADGES}/7950932`],
  ["Web and Mobile Application Development, Corvit Systems — January 2021 – June 2021", null],
].forEach(([b, url]) => bullet(b, { url }));

// ---------- Languages ----------
heading("Languages");
text("English (fluent), Urdu (fluent), Punjabi (fluent)", { size: 9, gap: 12 });

footer();
const bytes = await doc.save();
await mkdir("public/documents", { recursive: true });
await writeFile("public/documents/nabeel-ahmad-cv.pdf", bytes);
console.log(`CV written: public/documents/nabeel-ahmad-cv.pdf (${doc.getPageCount()} pages, ${bytes.length} bytes)`);
