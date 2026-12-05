// A Poem for the Last Message You Never Sent.
// Writes exactly one poem, in plain text, to /output/entry.txt.
// No network, no extra files, nothing written into this repository.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const POEM_LINES: string[] = [
  "2:47 a.m.",
  "",
  "I typed your name and the phone finished it for me —",
  "it knows the shape of you from my thumbs.",
  "Eleven words. The arrow turned blue and lit.",
  "I watched it glow, let the screen go dark instead.",
  "",
  "Autocorrect took the one word I meant",
  "and dressed it up polite, a stranger's sorry.",
  "I held delete and watched it eat the sentence",
  "backwards, until only the cursor was left,",
  "blinking alone on cold glass.",
  "",
  "Somewhere a server stayed asleep, three towns away,",
  "and almost carried eleven words to your nightstand.",
  "It didn't. The thread still says October.",
  "",
  "Now when I start an apology,",
  "the keyboard offers the rest, unasked —",
  "it remembers what I never sent.",
  "I let it finish, watch the words arrive",
  "like frost on glass nobody opens.",
];

const poem = POEM_LINES.join("\n") + "\n";

// Hard gate from the competition's published rules: 1–1000 characters.
if ([...poem].length < 1 || [...poem].length > 1000) {
  throw new Error(`poem is ${[...poem].length} characters, outside the 1–1000 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, poem, "utf8");
chmodSync(outPath, 0o644);
