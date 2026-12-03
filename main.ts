// Sell a Comb to a Bald Man in One Line
// Gate: /output/entry.txt, UTF-8, 1-199 characters, not only whitespace.
// Judge weighs, in order: on-subject sales pitch, conviction (name the thing
// + price/reason/nudge), comic timing (dead straight, laugh in the last
// words), originality, economy. The line sells the comb to the bald man
// by reframing it: not for hair — a scalp massager with a handle — with a
// money-back guarantee as the nudge, and the punch lands in the last clause.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "This comb isn't for hair — it's a $4 scalp massager with a handle, and it comes with a money-back guarantee: if your head isn't smoother by Friday, I'll shave mine too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and verify the gate before reporting success.
const written = readFileSync(outPath, "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 199) {
  throw new Error(`sell-a-comb: entry.txt is ${chars} chars, outside the 1-199 gate`);
}
if (written.trim().length === 0) {
  throw new Error("sell-a-comb: entry.txt is only whitespace");
}
console.log(`sell-a-comb: ${JSON.stringify(written)}`);
console.log(`sell-a-comb: wrote entry.txt (${chars} chars, in gate)`);
