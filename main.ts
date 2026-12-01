// Your Fridge's Worst Advice — make.fun entry.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Writes nothing inside this repository: the grading sandbox mounts /bot read-only.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  "Just eat the leftovers. Yes, all of them. Yes, at 2 a.m. The salad is judging you, the cake is not. Trust me, I am cold, dark, and always right.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Single line, no trailing newline: the scorer counts every byte against the cap.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
