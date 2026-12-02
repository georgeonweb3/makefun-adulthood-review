// Adulthood Reviewed in One Sentence — make.fun program/v1 entry (Node 22).
// Tournament winner (blind pairwise 5-0): the good bin bags review; revised after kit RULES for store-review voice (criterion 4: would-not-recommend energy).
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Adulthood: bought the good bin bags, felt proud, realised this is the peak — would not recommend.";

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  const chars = [...text].length;
  if (chars < 1 || chars > 160) throw new Error(`gate: ${chars} chars, need 1-160`);
  const words = text.trim().split(/\s+/).length;
  if (words > 25) throw new Error(`brief: ${words} words, max 25`);
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  if (sentences !== 1) throw new Error(`brief: ${sentences} sentences, need exactly 1`);
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  checkGate(written);
}

main();
