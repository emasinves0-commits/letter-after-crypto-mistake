import { writeFileSync, chmodSync } from "node:fs";

const letter = `Hey Tom,

Fake support, screen shared, wallet emptied while he stayed polite. I know. Mine took the money I had put aside for Gran's medicine, and he thanked me for my patience while he did it. Gran, told later, said: "Polite is not the same as kind, love."

The one thing I kept: I close the chat and open the app myself, typing the address by hand. Real help survives being hung up on. A thief needs you to stay in his window.

You reached for help because you were frightened, not because you are foolish. Tomorrow I am coming over. We revoke everything, slowly, and Gran is sending soup. She insists. So do I.

— your friend
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
const target = outDir.replace(/\/+$/, "") + "/entry.txt";
writeFileSync(target, letter, "utf8");
chmodSync(target, 0o644);
