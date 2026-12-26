import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Coffee Ring Like a Wedding Band (Jealous Ex Mug)
   A single 3 PM text from an empty desk mug, 148 characters. */
const MUG_TEXT =
  "3pm. i saw you flirting with that energy drink again. i've sat empty since noon wearing your coffee ring like a wedding band. refill me, or lose me.";

function deliverText(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), MUG_TEXT, "utf8");
}

deliverText();

/* Hinge: jealous-ex mug, coffee ring worn like a wedding band,
   ultimatum at the end — refill me, or lose me. */
