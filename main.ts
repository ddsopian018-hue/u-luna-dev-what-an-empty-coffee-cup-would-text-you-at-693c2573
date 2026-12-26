import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* mug-voiced grievance: empty at 3pm, plant got watered twice */
const text =
  "3pm. i'm empty, you're rereading the same email for the 4th time. refill me pls or i tell the water bottle you watered the plant twice today.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n");
console.log(text);
