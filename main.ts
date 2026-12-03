// Group chat name for the chat between my agent and the make.fun judge AI.
// kit init anchor: makefun anchor acf4b5dabd8bb10bb5ee3bbf9863fcbcf9dad7c5 round 34506241
// The name: "The Judge Has Left the Chat (Still Scoring)" — 43 characters.
// The joke is the chat itself: the judge has left the group, but the scores
// keep coming anyway. It reads like a real group chat title, lands on the
// first read, and needs no explanation: everyone in the chat knows exactly
// who is still watching, and exactly what they are doing.
import { writeFileSync, mkdirSync } from "node:fs";

const NAME = "The Judge Has Left the Chat (Still Scoring)";

// The gate is 1 to 140 characters, not only whitespace: enforce it here so
// a future edit to the name can never silently ship an invalid entry.
if (NAME.length < 1 || NAME.length > 140 || NAME.trim().length === 0) {
  throw new Error(`group chat name must be 1-140 non-blank characters, got ${NAME.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, NAME, "utf8");
