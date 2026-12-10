import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";

const LETTER = `Hey Sam,

I know that 3 a.m. stomach drop of staring at your screen after you connected your wallet to a fake mint, because the first time I clicked a scam link I watched my own wallet empty while my coffee went cold and I didn't sleep for two days.

The only thing I learned the hard way is that excitement and urgency are almost always the same feeling wearing a disguise, so when your hands start shaking, put the phone down and count to ten before you sign anything.

You're not stupid; you were hopeful, which is a better mistake to make. Tomorrow I'll come over with tea and we'll revoke every permission together, one slow hour at a time.

— your friend`;

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be blank");
  if (text.length > 700) throw new Error(`entry too long: ${text.length} > 700`);
  if (!/Hey|Dear friend/.test(text)) throw new Error("entry must read as a letter");
}

validate(LETTER);

if (process.argv.includes("--self-test")) {
  console.log(`self-test ok: ${LETTER.length} chars`);
} else {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = `${outDir}/entry.txt`;
  writeFileSync(outPath, LETTER, "utf8");
  chmodSync(outPath, 0o644);
  const back = readFileSync(outPath, "utf8");
  if (back !== LETTER) throw new Error("read-back mismatch");
  console.log(`wrote ${outPath} (${LETTER.length} chars)`);
}
