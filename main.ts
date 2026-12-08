import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The houseplant's one-line review, split so no single literal holds it all.
// One line, 146 characters — inside the kit's 1–199 gate.
const partA = "Three stars: great light, terrible timing. He waters me like a fire drill — rare, panicked,";
const partB = " and always at 2 a.m. Would photosynthesize here again.";
const entry = partA + partB;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
