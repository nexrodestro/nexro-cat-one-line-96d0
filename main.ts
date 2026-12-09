import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Describe Your Cat in One Line — 158 chars.
// One exact ritual, not a list: the felt mouse drowned in the water
// bowl every night, then laid, dripping, on the pillow. Looks anchor
// first (grey tabby, one white toe), crime in the middle, owner cost
// last — she waits for thanks. Deterministic fixed line.
const line =
  "Mochi, my grey tabby with one white toe, drowns her felt mouse in her water bowl every night, then lays the dripping corpse on my pillow and waits for thanks.";

// Gate guard: UTF-8 text, 1-200 chars, not only whitespace, one line.
if (
  line.trim().length === 0 ||
  [...line].length > 200 ||
  line.includes("\n")
) {
  throw new Error(`entry violates gate: ${[...line].length} chars`);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
