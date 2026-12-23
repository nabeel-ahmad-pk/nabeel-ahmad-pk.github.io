// Publishes the static export in `out/` to the `gh-pages` branch.
// Run `npm run build:pages` first (the `deploy:pages` script does both).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "out");
if (!fs.existsSync(path.join(out, "index.html"))) {
  console.error("out/index.html is missing. Run `npm run build:pages` first.");
  process.exit(1);
}

const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;
const remote =
  process.env.PAGES_REMOTE ??
  (token
    ? `https://x-access-token:${token}@github.com/nabeel-ahmad-pk/nabeel-ahmad-pk.github.io.git`
    : "https://github.com/nabeel-ahmad-pk/nabeel-ahmad-pk.github.io.git");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-pages-"));
fs.cpSync(out, tmp, { recursive: true });

const git = (args) => execFileSync("git", args, { cwd: tmp, stdio: "inherit" });
const commit = new Date().toISOString();

try {
  git(["init", "-q", "-b", "gh-pages"]);
  git(["add", "-A"]);
  git([
    "-c",
    "user.name=Nabeel Ahmad",
    "-c",
    "user.email=nabeel-ahmad-pk@users.noreply.github.com",
    "commit",
    "-q",
    "-m",
    `Deploy static site (${commit})`,
  ]);
  git(["push", "-q", "--force", remote, "gh-pages"]);
  console.log("Published to gh-pages on https://github.com/nabeel-ahmad-pk/nabeel-ahmad-pk.github.io");
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
