// not-a-robot-proof — writes the exact entry bytes to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt)
// and prints the identical bytes to stdout.
// Node 22 stdlib only, no dependencies.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I sneezed during my 2021 wedding vows, said 'bless you' to myself, and my mother-in-law still brings it up every Christmas.\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const bytes = Buffer.from(ENTRY, "utf8");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bytes);
process.stdout.write(bytes);
