// A one-line note from a houseplant that was forgotten at watering time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Thank you for the sunlight and the occasional guilt-watering; my one brown leaf is keeping a diary, and chapter twelve is just your name.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(entry);
