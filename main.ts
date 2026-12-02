// The Midnight Toast Recipe Contest — round 2 entry.
// Writes one toast recipe to <output dir>/entry.txt.
// Deterministic: no network, no clock, no randomness. The recipe text
// below is a fixed constant; the program only validates and writes it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Round 2 recipe: Midnight Miso-Honey Butter Toast.
// One slice of bread + exactly four ordinary pantry ingredients
// (butter, white miso, honey, sesame seeds), listed up front so the
// count is obvious. No pan, no grill: 3 minutes, beginner-proof.
const RECIPE =
  "Midnight Miso-Honey Butter Toast \u2014 1 thick slice white bread, 1 tbsp butter, " +
  "1 tsp white miso, 1 tsp honey, a pinch of sesame seeds. Mash the miso into the " +
  "soft butter with the honey until smooth and glossy. Toast the bread until golden " +
  "and crisp at the edges, then spread the miso-honey butter edge to edge while it " +
  "is still hot so it melts deep into the crumb. Scatter the sesame seeds on top. " +
  "Salty-sweet, nutty and deeply savoury \u2014 like salted caramel met a warm bakery " +
  "at 1 a.m. Ready in 3 minutes, no pan needed.";

// The gate requires UTF-8 text of 1-600 characters, not only whitespace.
// Also reject leading/trailing whitespace: the entry is judged exactly
// as written, so what the judge sees must be the recipe and nothing else.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 600 || RECIPE.trim().length === 0) {
  throw new Error(`Recipe must be 1-600 characters, got ${chars}`);
}
if (RECIPE !== RECIPE.trim()) {
  throw new Error("Recipe must not start or end with whitespace");
}
if (Buffer.from(RECIPE, "utf8").toString("utf8") !== RECIPE) {
  throw new Error("Recipe must be valid UTF-8 text");
}

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
