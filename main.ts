import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Baccarat Rouge 540 at Home — original inspired-by blend, not the commercial formula. Makes 10 ml at ~18%.

CONCENTRATE (about 2 ml, 22 drops): base first — 4 drops fir balsam, 3 cedarwood, 2 ambroxan 10%, 2 oakmoss absolute 10%; heart — 3 drops amberwood, 2 ambergris accord (or ambrette seed, vegan); top — 2 drops saffron CO2 10%, 3 jasmine absolute 10%, 1 drop sugar-cane accord.

BUY: Perfumer's Apprentice, Creating Perfume, Eden Botanicals; Amazon stocks most too.

BLEND: add base, heart, then top to a 10 ml amber bottle; swirl, rest 24 h. DILUTE: top up with 8 ml perfumer's alcohol (190 proof) for ~18%. MACERATE: 2–4 weeks in a cool dark cupboard, shaking gently twice a week. Ready when saffron softens into amberwood and the dry-down smells sweet-woody, not sharp.

WEAR: 2 sprays on pulse points (wrists, neck). Patch-test inner arm 24 h before first wear; skip broken skin. STORE: upright, away from heat and light; use within 12 months.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} chars)`);
