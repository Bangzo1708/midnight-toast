// The Midnight Toast Recipe Contest — entrypoint (program/v1, Node 22).
// Writes one toast recipe to /output/entry.txt.
// Deterministic: the recipe is a constant string; no input, no network,
// no clock, no randomness. The output is byte-identical on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Midnight Honey-Chilli Crunch Toast

Toast 1 thick slice of white bread until golden and crisp at the edges. While it's still hot, spread 1 tbsp smooth peanut butter edge to edge so it melts into the crumb. Drizzle 1 tsp honey in a slow zigzag, then scatter a pinch of chilli flakes and a tiny pinch of flaky sea salt on top. Sweet, salty and warm, with a slow chilli heat that creeps in just after the honey — crunchy at the edges, soft and gooey in the middle. Ready in 3 minutes, no pan needed.
`;

const outDir = process.env.MIDNIGHT_TOAST_OUTPUT ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
