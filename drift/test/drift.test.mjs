import { test } from "node:test";
import assert from "node:assert/strict";
import { diff, splitDocs, norm } from "../drift.mjs";

const guide = `| Light | What it means |
| --- | --- |
| **Solid amber** | Recording |
## Charging & battery
- **Charging:** **Blinking green.**`;
const docs = `| Light | What it means |
| --- | --- |
| **Solid amber** | Recording |
| **Solid white** | Paused |
## Charging and battery [#charging-and-battery]
* **Charging:** &#x2A;*Blinking green.**`;

test("finds the row only one site has, ignores & vs and and markup", () => {
  const d = diff(guide, docs);
  assert.deepEqual(d.onlyInDocs, ["row: solid white"]);
  assert.deepEqual(d.onlyInGuide, []);
});

test("splits llms-full into pages by top-level heading", () => {
  const p = splitDocs("# A\nx\n## sub\n# B\ny\n");
  assert.deepEqual(Object.keys(p), ["A", "B"]);
  assert.match(p.A, /## sub/);
});

test("norm flattens links and quotes", () => {
  assert.equal(norm('see [Pause and Resume](/docs/x) "now"'), "see pause and resume now");
});
