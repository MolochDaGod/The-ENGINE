/** Updates the saved copy of the studio's games list: npm run games:refresh */
import { writeFileSync } from "node:fs";

const r = await fetch("https://games.grudge-studio.com/games.json");
const list = r.ok ? await r.json() : null;
if (!list?.games?.length) { console.error(`The arcade's list didn't come (HTTP ${r.status}). Nothing changed.`); process.exit(1); }
writeFileSync(new URL("../client/src/data/arcadeGames.json", import.meta.url), JSON.stringify(list, null, 1) + "\n");
console.log(`${list.games.length} games`);
