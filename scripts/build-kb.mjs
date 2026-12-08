// Writes the help articles in src/kb.js out as Markdown files, a kb.json and an llms.txt
// into public/kb/, so a support agent (or a help-center import) can read them directly.
import { mkdirSync, writeFileSync } from "node:fs";
import { KB, CONTACT_TEMPLATE } from "../src/kb.js";

const out = new URL("../public/kb/", import.meta.url);
mkdirSync(out, { recursive: true });
const md = (k) => [
  "---", `id: ${k.id}`, `question: "${k.q.replace(/"/g, '\\"')}"`, `tags: [${k.tags.join(", ")}]`,
  `sources:`, ...k.src.map((s) => `  - ${s}`), "---", "", `# ${k.q}`, "", k.a, "", "## Steps", "",
  ...k.steps.map((s, i) => `${i + 1}. ${s}`), "",
  ...(k.open ? ["## Open question for the Pocket team", "", k.open, ""] : []),
  "## Still stuck?", "", "Email hey@heypocket.com with:", "", "```", CONTACT_TEMPLATE, "```", "",
].join("\n");
for (const k of KB) writeFileSync(new URL(`${k.id}.md`, out), md(k));
writeFileSync(new URL("kb.json", out), JSON.stringify({ source: "Rewritten from docs.heypocketai.com and guide.heypocket.com by Dhruv Paleja (sample, not official)", articles: KB }, null, 2));
writeFileSync(new URL("llms.txt", out), ["# Pocket help (sample rewrite)", "", "> Answer-first help articles for the Pocket recorder. One question per file.", "",
  ...KB.map((k) => `- [${k.q}](./${k.id}.md): ${k.a}`), ""].join("\n"));
console.log(`wrote ${KB.length} articles to public/kb/`);
