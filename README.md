# Pocket help, rewritten (job sample)

Not Pocket's site or code. A sample by Dhruv Paleja for the Customer Support Specialist role at Pocket (YC W26).

Live: https://dhruvpaleja.github.io/pocket-answers/

## What I found (checked 8 Dec 2026)

Pocket has two help centers:

- **guide.heypocket.com** (the setup guide). support.heypocketai.com redirects here and the site footer links it as "Setup Guide". It has 7 articles. Six are dated 5 Oct 2025 and the seventh is dated 2021.
- **docs.heypocketai.com** (the docs). These are kept current.

What the docs have and the setup guide doesn't:

- solid white = paused;
- pause and resume;
- Resync From Device;
- the Android Nearby devices permission;
- Wi-Fi Upload, recording Zoom/Teams/Meet and transfer ownership;
- 22 help pages in all with no guide article.

Separately, the docs list a double-press of the side button as both the battery check and pause, and no page says which one happens when.

## What's here

- `src/kb.js` holds 8 answer-first help articles (white light, double-press, pairing stuck on solid blue, app can't find Pocket, missing recording, battery and charging, missing transcript, returns and warranty). They are rewritten from Pocket's own docs, and each one links its sources.
- `npm run kb` writes them to `public/kb/` as Markdown, `kb.json` and `llms.txt`, ready for a help center import or the support agent's knowledge base.
- `drift/drift.mjs` reads both sites' public llms files, pairs up the articles that cover the same thing, and prints every light, heading and step that one side has and the other doesn't. Run it with `node drift.mjs --json report.json`. Tests: `node --test test/` (3 passing).
- The page itself is Vite, React, Tailwind 4, framer-motion and lenis. Build with `npm run build`.

Photos are stills from videos on heypocket.com. Pocket is a trademark of Open Vision Engineering Inc.
