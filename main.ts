import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of Planet Earth: the planet ships with a manufacturing
// defect — a 23.5-degree axial tilt — and customer support insists it is a
// feature. Specific, concrete, and a complaint every gardener recognises.
// The em dash gives the line one sharp turn instead of a flat comma splice.
const REVIEW =
  "One star. Lovely planet, but it ships tilted 23.5 degrees — my garden freezes in January, fries in July, and support calls it a feature.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} characters to ${join(outDir, "entry.txt")}`);
