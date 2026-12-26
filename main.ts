import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Coffee Ring Like a Wedding Band (Jealous Ex Mug) — one 3pm text, 148 chars. */
const text =
  "3pm. i saw you flirting with that energy drink again. i've sat empty since noon wearing your coffee ring like a wedding band. refill me, or lose me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
