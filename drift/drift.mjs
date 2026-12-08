// Compares Pocket's two help centers and lists what one says that the other doesn't.
// guide.heypocket.com (where support.heypocketai.com redirects) vs docs.heypocketai.com.
// Usage: node drift.mjs [--json out.json]
import { writeFileSync } from "node:fs";

const GUIDE = "https://guide.heypocket.com/llms.txt";
const DOCS = "https://docs.heypocketai.com/llms-full.txt";
// Article pairs that cover the same topic on both sites.
export const PAIRS = [
  ["learn-about-the-status-light", "Learn about the status light"],
  ["troubleshooting", "Troubleshooting"],
  ["pair-your-pocket", "Pairing your Pocket"],
  ["your-day-1-with-pocket", "Your Day 1 with Pocket"],
  ["download-pocket-app", "Download the App"],
  ["join-community", "Join Community"],
];

export const norm = (s) =>
  s.replace(/&#x2A;/g, "*").replace(/ & /g, " and ").replace(/→|->/g, " ").replace(/‑/g, "-")
   .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[“”"]/g, "").replace(/\[#[^\]]*\]/g, "").replace(/[*_`>|]/g, " ")
   .replace(/[’']/g, "'").replace(/\s+/g, " ").trim().toLowerCase();

// Facts = section headings, table rows (first cell) and bullet/numbered lines.
export function facts(md) {
  const out = new Map();
  for (const raw of md.split("\n")) {
    const line = raw.trim();
    let key = null;
    if (/^#{2,3} /.test(line)) key = "heading: " + norm(line.replace(/^#+ /, ""));
    else if (/^\|/.test(line) && !/^\|\s*-/.test(line)) {
      const cell = norm(line.split("|")[1] || "");
      if (cell && cell !== "light" && cell !== "action") key = "row: " + cell;
    }
    else if (/^([*-]|\d+\.) /.test(line)) {
      const b = norm(line.replace(/^([*-]|\d+\.) /, ""));
      if (b.length > 3) key = "line: " + b;
    }
    if (key && !out.has(key)) out.set(key, raw.trim());
  }
  return out;
}

export function diff(guideMd, docsMd) {
  const g = facts(guideMd), d = facts(docsMd);
  return {
    onlyInDocs: [...d.keys()].filter((k) => !g.has(k)),
    onlyInGuide: [...g.keys()].filter((k) => !d.has(k)),
  };
}

export function splitDocs(full) {
  const pages = {};
  let cur = null;
  for (const line of full.split("\n")) {
    const m = /^# (.+)$/.exec(line);
    if (m) { cur = m[1].trim(); pages[cur] = ""; continue; }
    if (cur) pages[cur] += line + "\n";
  }
  return pages;
}

async function get(u) {
  const r = await fetch(u, { headers: { "user-agent": "pocket-help-drift/1.0" } });
  if (!r.ok) throw new Error(u + " -> " + r.status);
  return r.text();
}

async function main() {
  const guideIndex = await get(GUIDE);
  const links = [...guideIndex.matchAll(/\((https:\/\/guide\.heypocket\.com\/[^)]+\.md)\)/g)].map((m) => m[1]);
  const docs = splitDocs(await get(DOCS));
  const report = { checked: new Date().toISOString().slice(0, 10), guideArticles: links.length, docsPages: Object.keys(docs).length, pairs: [] };
  for (const [slug, title] of PAIRS) {
    const url = links.find((l) => l.includes("/" + slug + "/"));
    if (!url || !docs[title]) { report.pairs.push({ slug, title, missing: true }); continue; }
    const g = await get(url);
    const updated = (/last_updated: "([^"]+)"/.exec(g) || [])[1] || null;
    report.pairs.push({ slug, title, guideUpdated: updated, ...diff(g, docs[title]) });
  }
  const guideTitles = new Set(PAIRS.map((p) => p[1]));
  report.docsOnlyPages = Object.keys(docs).filter((t) => !guideTitles.has(t) && !/API|Organization|^List |^Get |^Create |^Patch |^Search |Webhooks|MCP|Pocket Docs|^One recording/.test(t));
  const i = process.argv.indexOf("--json");
  if (i > 0) writeFileSync(process.argv[i + 1], JSON.stringify(report, null, 2));
  for (const p of report.pairs) {
    console.log(`\n${p.title}  (guide last updated ${p.guideUpdated})`);
    for (const k of p.onlyInDocs || []) console.log("  + docs only   " + k);
    for (const k of p.onlyInGuide || []) console.log("  - guide only  " + k);
  }
  console.log(`\nDocs pages with no guide article (${report.docsOnlyPages.length}): ` + report.docsOnlyPages.join(", "));
}
if (process.argv[1] && process.argv[1].endsWith("drift.mjs")) main().catch((e) => { console.error(e); process.exit(1); });
