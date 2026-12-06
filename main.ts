// Hands the game in: copies game/ and screenshots/ to the output
// directory and writes dossier.json with buildDossier from the kit's
// vendored library. Node 22, standard library only. Every path is
// resolved from this file's own location, never the working directory,
// and the output folder is only created, never deleted.

import { buildDossier } from "./vendor/makefun-game.ts";
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const gameDir = join(here, "game");
const shotsDir = join(here, "screenshots");

mkdirSync(outDir, { recursive: true });
cpSync(gameDir, join(outDir, "game"), { recursive: true });
cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });
writeFileSync(join(outDir, "dossier.json"), buildDossier(here, { text_max_bytes: 163840 }), { mode: 0o644 });
