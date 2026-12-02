// The final boss of the game, named in a single word.
//
// Threnody: a funeral dirge, a song sung for the dead.
// A boss whose very name is the lament the world sings
// after it has already lost — the last thing the player
// hears before the screen fades to black.
const BOSS_NAME = "Threnody";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BOSS_NAME, "utf8");
