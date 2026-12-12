import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const letter = `Hey Tom,

Fake support, screen shared, wallet emptied while he stayed polite. I know. Mine took the money I had put aside for Gran's medicine, and he thanked me for my patience while he did it. Gran, told later, said: "Polite is not the same as kind, love."

The one thing I kept: I close the chat and open the app myself, typing the address by hand. Real help survives being hung up on. A thief needs you to stay in his window.

You reached for help because you were frightened, not because you are foolish. Tomorrow I am coming over. We revoke everything, slowly, and Gran is sending soup. She insists. So do I.

— your friend`;

// Entry: G6 letter to Tom (628 chars, gate 700).
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, letter + "\n", "utf8");
chmodSync(outPath, 0o644);
