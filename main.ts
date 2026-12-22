import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My bad — I read your text in the shower, replied out loud, and my shampoo has been keeping your secret ever since.";

function assertGate(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > 240) {
    throw new Error(`entry must be 1-240 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
}

function emitEntry(text: string): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
  console.log(`wrote entry.txt (${[...text].length} characters)`);
}

assertGate(ENTRY);
emitEntry(ENTRY);
