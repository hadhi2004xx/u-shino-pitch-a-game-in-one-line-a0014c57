// Pitch a Game in One Line: a management-sim pitch with a punchline.
// The game names itself in the title, shows the hook (renting out
// dragons), and ends on a concrete, funny moment of play: the customer
// blaming you for the dragon they brought back singed and late. The
// joke works because the shopkeeper, not the dragon, takes the blame.
// Gate: UTF-8, 1 to 140 characters, one line.
// Verified this session: writes exactly 127 characters, byte-identical
// across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "RENT-A-DRAGON: run a dragon-rental shop where customers return ",
  "their dragons singed, late, and somehow it is always your fault.",
];
const line = parts.join("");
const MAX = 140;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
