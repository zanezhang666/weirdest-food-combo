// Defend Your Weirdest Food Combo in One Line — make.fun entry.
//
// The program writes one defended line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The gate requires UTF-8 text of 1..199 characters, not only whitespace,
// so the line is validated here before it is written.
//
// The line: banana + mayonnaise on white bread. A real Southern sandwich,
// defended on flavour logic — mayonnaise is egg and oil, a banana is custard
// in a peel, and together they are banana pudding that never needed a bowl.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY_LINE =
  "Banana and mayonnaise on white bread: mayo is just egg and oil, banana is custard in a peel, and together they're banana pudding that never needed a bowl.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...ENTRY_LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry line must be 1..199 characters, got ${chars}`);
}
if (ENTRY_LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
console.log(ENTRY_LINE);
