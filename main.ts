// Madam Moiselle — DIY "inspired by" perfume recipe.
// Writes the fixed recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output/entry.txt), deterministically.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Madam Moiselle, inspired by: 10ml alcohol + 2ml oils. Top: orange, mandarin, bergamot, orange blossom. Heart: Turkish rose, jasmine, ylang ylang, mimosa. Base: patchouli, white musk, vanilla, vetiver, tonka, opoponax. Shake; macerate 4 wks dark; filter. Patch-test; never ingest.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
