import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { mkdir, writeFile } from "node:fs/promises";

const INK = rgb(0.08, 0.09, 0.11);
const MUTED = rgb(0.42, 0.45, 0.49);
const LIME = rgb(0.55, 0.82, 0.22);

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const M = 52;
const WIDTH = PAGE_W - M * 2;

const doc = await PDFDocument.create();
doc.setTitle("Nabeel Ahmad — Senior Software Engineer");
doc.setAuthor("Nabeel Ahmad");
doc.setSubject("Senior Software Engineer — Full Stack & AI");
doc.setKeywords(["Full Stack", "AI", "RAG", "SaaS", "Django", "Next.js"]);

const roman = await doc.embedFont(StandardFonts.Helvetica);
const bold = await doc.embedFont(StandardFonts.HelveticaBold);
const mono = await doc.embedFont(StandardFonts.Courier);

let page = doc.addPage([PAGE_W, PAGE_H]);
let y = PAGE_H - M;

function newPage() {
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
  if (y - space < M + 24) newPage();
}

function text(str, { font = roman, size = 9.5, color = INK, x = M, gap = 13 } = {}) {
  ensure(gap);
  page.drawText(str, { x, y: y - size, size, font, color });
  y -= gap;
}

function paragraph(str, { size = 9.5, color = MUTED, gap = 12.5, font = roman } = {}) {
  for (const line of wrap(str, font, size, WIDTH)) text(line, { size, color, gap, font });
}

function heading(str) {
  ensure(46);
  y -= 20;
  page.drawText(str.toUpperCase(), { x: M, y, size: 8, font: mono, color: LIME });
  y -= 7;
  page.drawLine({ start: { x: M, y }, end: { x: PAGE_W - M, y }, thickness: 0.7, color: rgb(0.85, 0.87, 0.88) });
  y -= 13;
}

function bullet(str) {
  ensure(14);
  page.drawCircle({ x: M + 2.5, y: y - 4, size: 1.3, color: LIME });
  const lines = wrap(str, roman, 9, WIDTH - 14);
  lines.forEach((line, i) => {
    text(line, { x: M + 12, size: 9, color: MUTED, gap: i === lines.length - 1 ? 12.5 : 11.5 });
  });
}

// Header
page.drawText("NABEEL AHMAD", { x: M, y: y - 24, size: 25, font: bold, color: INK });
page.drawText("SENIOR SOFTWARE ENGINEER", { x: M, y: y - 40, size: 9, font: mono, color: LIME });
y -= 52;
page.drawText("Lahore, Pakistan  /  nahmadbeel13@gmail.com  /  +92 336 4300564", {
  x: M,
  y,
  size: 8.5,
  font: roman,
  color: MUTED,
});
y -= 11;
page.drawText("github.com/nahmad-cc", { x: M, y, size: 8.5, font: roman, color: MUTED });
y -= 14;
page.drawLine({ start: { x: M, y }, end: { x: PAGE_W - M, y }, thickness: 1.4, color: INK });
y -= 18;

paragraph(
  "Senior Software Engineer with 4+ years of experience designing full-stack applications, SaaS platforms, microservices and AI-powered solutions. I work across the product lifecycle: requirements, architecture, interfaces, APIs, database optimization and production deployment. Currently leading a team of 5-6 engineers and working directly with clients on technical decisions.",
  { size: 9.5, color: INK, gap: 13 }
);

heading("Core expertise");
paragraph(
  "Frontend: React, Next.js, TypeScript, Redux, TanStack Query, Tailwind CSS. Backend: Node.js, NestJS, Python, Django, FastAPI, REST APIs, microservices. AI: RAG, LLM agents, hybrid retrieval (BM25 + pgvector), cross-encoder reranking, guardrails. Data: PostgreSQL, MongoDB, MySQL, Redis. Cloud: AWS (ECS, EC2, RDS, S3, CloudWatch), Docker, GitHub Actions, Google Cloud Run.",
  { size: 9, gap: 12.5 }
);

heading("Experience");
text("Senior Software Engineer — Coding Cops", { font: bold, size: 10.5, gap: 12 });
text("March 2025 – Present  /  Lahore, Pakistan", { size: 8, color: MUTED, gap: 13 });
[
  "Lead a team of 5-6 developers; own code quality and conduct code reviews.",
  "Mentor engineers and participate in technical discussions with clients.",
  "Gather requirements, design technical solutions and build full-stack applications and APIs.",
  "Contribute to CI/CD pipelines and automated testing.",
  "Selected work: ARII AI (AI-powered PropTech SaaS) and MediCipher (PDPM reimbursement SaaS).",
].forEach(bullet);

y -= 6;
text("Full Stack Developer (MERN) — Frizhub", { font: bold, size: 10.5, gap: 12 });
text("June 2022 – February 2025  /  Lahore, Pakistan", { size: 8, color: MUTED, gap: 13 });
[
  "Designed and developed front-end interfaces and backend APIs using NestJS, Express.js and Node.js.",
  "Built and optimized web applications and integrated frontend and backend systems.",
  "Worked with clients and engineering teams on the Cheezious platform and other products.",
  "Delivered modules across food delivery, digital assets and POS/inventory products.",
].forEach(bullet);

heading("Selected projects");
const projects = [
  [
    "ARII AI — Senior Software Engineer",
    "In-app AI assistant on a multi-stage agent pipeline: input validation, intent classification, policy authorization, planning and execution. Hybrid RAG with BM25 and pgvector, Reciprocal Rank Fusion, cross-encoder reranking and parent-child chunk expansion. Cited answers, natural-language analytics with whitelisted parameterized queries, Redis caching for query plans and chat history.",
  ],
  [
    "MediCipher — Senior Software Engineer",
    "MDS ZIP upload workflow with a four-stage progress tracker and FastAPI job polling, including cancellation and completed-with-issues states. Optimized ZIP-to-database processing with stage timing and per-job lookup reuse, guarded by output-equivalence tests. Stripe billing, feature flags, audit events, super-admin reporting and PDF/Excel/CSV exports.",
  ],
  [
    "Cheezious — Full Stack Developer",
    "Multi-team food delivery platform: NestJS backend modules, payment integrations, Google Maps tracking, admin dashboard and React/Next.js frontend features across customer, rider, branch and CRM workflows.",
  ],
  [
    "Legacy Suite & Digital Signage POS",
    "Next.js landing pages and React interfaces for digital asset management and legacy contacts. POS and inventory system with React/Redux, Node.js/Express and MongoDB: product and category management, live stock tracking and order dispatch.",
  ],
];
for (const [title, body] of projects) {
  text(title, { font: bold, size: 9.5, gap: 11.5 });
  paragraph(body, { size: 8.8, gap: 11.5 });
  y -= 5;
}

heading("Education");
text("Bachelor of Science in Computer Science", { font: bold, size: 9.5, gap: 11.5 });
text("University of Gujrat, Lahore Sub Campus  /  October 2017 – December 2021", { size: 8.3, color: MUTED, gap: 12 });

heading("Certifications");
[
  "Google Cloud Computing: Cloud Computing Fundamentals — February 2024",
  "Google Cloud Computing: Infrastructure in Google Cloud — February 2024",
  "Google Cloud Computing: Networking — February 2024",
  "Web and Mobile Application Development, Corvit Systems — January to June 2021",
].forEach(bullet);

ensure(40);
y -= 10;
page.drawLine({ start: { x: M, y }, end: { x: PAGE_W - M, y }, thickness: 0.7, color: rgb(0.85, 0.87, 0.88) });
y -= 12;
page.drawText("No user, revenue or performance metrics are listed without a documented source.", {
  x: M,
  y,
  size: 7.5,
  font: roman,
  color: MUTED,
});

const bytes = await doc.save();
await mkdir("public/documents", { recursive: true });
await writeFile("public/documents/nabeel-ahmad-cv.pdf", bytes);
console.log(`CV written: public/documents/nabeel-ahmad-cv.pdf (${doc.getPageCount()} pages, ${bytes.length} bytes)`);
