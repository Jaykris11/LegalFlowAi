#!/usr/bin/env node
// Prints a build-time progress summary parsed from PROGRESS.md.
// Runs automatically after `npm run build` (postbuild) and via `npm run progress`.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let md = "";
try {
  md = readFileSync(join(root, "PROGRESS.md"), "utf8");
} catch {
  console.log("\n[progress] PROGRESS.md not found.");
  process.exit(0);
}

const items = [...md.matchAll(/^- \[( |x)\] (.+)$/gm)].map((m) => ({
  done: m[1] === "x",
  label: m[2].trim(),
}));

const done = items.filter((i) => i.done).length;
const total = items.length;
const pct = total ? Math.round((done / total) * 100) : 0;

const barLen = 28;
const filled = Math.round((pct / 100) * barLen);
const bar = "█".repeat(filled) + "░".repeat(barLen - filled);

const line = "─".repeat(52);
console.log(`\n┌${line}┐`);
console.log(`│  LEGALFLOW AI — BUILD PROGRESS`.padEnd(53) + "│");
console.log(`├${line}┤`);
for (const i of items) {
  const mark = i.done ? "✓" : "·";
  const text = `${mark} ${i.label}`;
  console.log(`│ ${text.length > 50 ? text.slice(0, 49) + "…" : text}`.padEnd(53) + "│");
}
console.log(`├${line}┤`);
console.log(`│ ${bar} ${String(pct).padStart(3)}%  (${done}/${total})`.padEnd(53) + "│");
console.log(`└${line}┘\n`);
