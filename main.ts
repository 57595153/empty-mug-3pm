import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "It's 3 PM and I've been out of coffee since 10. Please refill me—two pens moved in and a highlighter just asked if heat is included.";

const text = ENTRY_TEXT.trim();
if (text.length < 1 || text.length > 160) {
  throw new Error(`Entry text length ${text.length} outside 1..160 limit`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");

