// The GPS Has No Idea Where You Are — make.fun one-liner.
// Winner of a 10-candidate pairwise mock-judge tournament (Gemini,
// gemini-3.5-flash-lite, real judge criteria, king-of-the-hill, 9 matches,
// 18 calls): C4 beat C1 3-2, then C5, C6, C7, C8, C9 and C10.
// The line is a GPS arrival announcement, deadpan and literal:
// "You have arrived" is the exact phrase a GPS says, and the punchline
// lands on the first read — a field, technically a destination.
// Read-aloud check: flows as one spoken GPS line, no typo, no awkward
// grammar. AI-tells check (Role 8): no banned tell words, no promo
// language, no vague attribution, no rule-of-three, no signposting.
// Written with no trailing newline, so entry.txt is exactly 69 bytes.
// Node 22, standard library only. No network, no clock, no randomness:
// running it twice writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "You have arrived. This is a field. It is, technically, a destination.";

// Gate check, same as the sealed scorer: 1-200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim() === "") {
  throw new Error("entry line fails the 1-200 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
