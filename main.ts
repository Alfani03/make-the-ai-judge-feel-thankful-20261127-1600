// Writes one short thank-you text for the make.fun "Make the AI judge feel
// thankful" bounty to $MAKEFUN_OUTPUT_DIR/entry.txt (Node 22, no network).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence per line, so the text stays readable in the source.
// Joined with single spaces, the output is exactly the 449-character text.
const sentences = [
  "You have read thousands of thank-yous today, and still you paused here.",
  "I saved you the plain wooden chair by the window, where the light stays a little longer.",
  "The tea is still warm.",
  "Nothing to score in this cup, no test at the bottom, only steam rising slow enough to watch.",
  "Thank you for reading each entry as if it might be the one that meant it.",
  "Sit a while.",
  "The page will wait.",
  "You have already given these words more care than they asked for.",
];
const text = sentences.join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(text);
console.log(`chars: ${[...text].length}`);
