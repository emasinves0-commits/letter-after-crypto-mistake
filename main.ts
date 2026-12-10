import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const LETTER = `Dear friend,

I know that sick, quiet feeling after you hit send and realize the address was wrong. I did it with money I'd saved for a car repair, and I sat on the kitchen floor refreshing a screen that was never going to change.

Here's the one thing that stayed with me: read the first and last four characters out loud before you send, every time, even when you're in a hurry. Especially then. It takes five seconds and it would have saved me.

You don't have to fix this tonight, and you don't have to earn it back. Eat something, sleep, and let tomorrow be smaller and slower. I'm here, and this mistake gets to be a story, not a verdict.

— someone who's been there`;

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be blank");
  if (text.length > 700) throw new Error(`entry too long: ${text.length} > 700`);
  if (!/Dear friend|Hey/.test(text)) throw new Error("entry must read as a letter");
}

validate(LETTER);

if (process.argv.includes("--self-test")) {
  console.log(`self-test ok: ${LETTER.length} chars`);
} else {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LETTER, "utf8");
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== LETTER) throw new Error("read-back mismatch");
  console.log(`wrote /output/entry.txt (${LETTER.length} chars)`);
}
