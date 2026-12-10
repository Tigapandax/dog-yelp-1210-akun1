import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A Dog's One-Line Yelp Review — gate: UTF-8 text, 1-200 characters,
// not only white space. Judge: dog logic first, punchline last, stars part of the joke.
const ENTRY =
  "★★★★★ Mailman: doorbell rings, I bark once, he flees, house saved. 5 stars — my favorite villain loses daily and never learns.";

function gate(text: string): boolean {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) return false;
  if (text.trim().length === 0) return false;
  if (/[\r\n]/.test(text)) return false; // one line
  if (!text.includes("★")) return false; // Yelp stars
  return true;
}

// Self-test: final entry must pass; bad examples must be rejected.
function selfTest(): void {
  const bad: Array<[string, string]> = [
    ["empty", ""],
    ["whitespace only", "   "],
    ["too long", "★".repeat(201)],
    ["two lines", "★★★★★ good boy\nwould bark again"],
    ["no stars", "The mailman left again. House saved."],
  ];
  if (!gate(ENTRY)) throw new Error("final entry fails gate");
  for (const [name, text] of bad) {
    if (gate(text)) throw new Error(`bad example not rejected: ${name}`);
  }
  console.log("self-test: PASS (final passes gate, 5 bad examples rejected)");
}

selfTest();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
if (!gate(back)) throw new Error("written entry fails gate");

const chars = [...back].length;
const bytes = Buffer.byteLength(back, "utf8");
console.log(back);
console.log(`chars=${chars} bytes=${bytes}`);
