// Adds clickable links to the CV in scripts/cv-source.pdf and writes the
// result to public/documents/nabeel-ahmad-cv.pdf.
// The text and layout of the PDF do not change; only link annotations are added.
import fs from "node:fs";
import path from "node:path";
import { PDFDocument, PDFName, PDFString, StandardFonts, rgb } from "pdf-lib";

const root = process.cwd();
const source = path.join(root, "scripts", "cv-source.pdf");
const target = path.join(root, "public", "documents", "nabeel-ahmad-cv.pdf");

const PROFILE =
  "https://www.cloudskillsboost.google/public_profiles/e835a3e6-75ae-4128-bb7e-b9d108a5e938/badges";
const badge = (id) => `${PROFILE}/${id}`;
const LINKEDIN = "https://www.linkedin.com/in/nahmad13/";

// The source CV has no LinkedIn entry. Append it to the page 1 contact row,
// after `github.com/nahmad-cc`, in the same Helvetica 9pt style.
const CONTACT_X = 414.441;
const CONTACT_Y = 749.0394;
const CONTACT_TEXT = "| linkedin.com/in/nahmad13";

// Coordinates come from `pdftotext -bbox` on scripts/cv-source.pdf.
// They are in top-left origin points; pdf-lib uses bottom-left origin.
const PAGE_HEIGHT = 841.8898;
const links = [
  // Page 1: contact row
  {
    page: 0,
    rect: [203.89, 86.39, 313.56, 94.71],
    url: "mailto:nahmadbeel13@gmail.com",
  },
  {
    page: 0,
    rect: [320.9, 86.39, 411.94, 94.71],
    url: "https://github.com/nabeel-ahmad-pk",
  },
  {
    page: 0,
    rect: [419.28, 86.39, 528.49, 94.71],
    url: LINKEDIN,
  },
  // Page 2: certifications
  {
    page: 1,
    rect: [62.35, 331.37, 305.29, 339.98],
    url: badge("7946235"),
  },
  {
    page: 1,
    rect: [62.35, 344.77, 295.99, 353.38],
    url: badge("7949712"),
  },
  {
    page: 1,
    rect: [62.35, 358.17, 218.45, 366.78],
    url: badge("7950932"),
  },
];

const doc = await PDFDocument.load(fs.readFileSync(source));
const pages = doc.getPages();
const font = await doc.embedFont(StandardFonts.Helvetica);
pages[0].drawText(CONTACT_TEXT, {
  x: CONTACT_X,
  y: CONTACT_Y,
  size: 9,
  font,
  color: rgb(0, 0, 0),
});

for (const { page, rect: [x0, yTop0, x1, yTop1], url } of links) {
  const p = pages[page];
  const ann = doc.context.obj({
    Type: "Annot",
    Subtype: "Link",
    Rect: [x0, PAGE_HEIGHT - yTop1, x1, PAGE_HEIGHT - yTop0],
    Border: [0, 0, 0],
    C: [0, 0, 0],
    A: { Type: "Action", S: "URI", URI: PDFString.of(url) },
  });
  const ref = doc.context.register(ann);
  const existing = p.node.Annots();
  if (existing) existing.push(ref);
  else p.node.set(PDFName.of("Annots"), doc.context.obj([ref]));
}

fs.writeFileSync(target, await doc.save());
console.log(`Wrote ${target} with ${links.length} links`);
