// Revision after local check: recipe is 979 characters, inside the 1000
// gate; concentrate proportions re-summed to exactly 2.0ml.
// Craft notes: original inspired-by blend from the public notes only.
// Spine: safraleine (saffron) + ethyl maltol (sugar) over ambroxan/Amberwood,
// fir balsam and cedar; Hedione/jasmine lifts the top, Evernyl stands in for
// oakmoss. All 10% stocks are standard perfumery-supplier dilutions; the
// concentrate sums to exactly 2.0ml, diluted with 8.0ml alcohol = 20%.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Rouge-at-Home (inspired-by, 10ml)
Buy 10% dilutions + pipettes from a perfumery supplier (Perfumer's Apprentice/Pell Wall) and perfumer's alcohol. Concentrate, 2.0ml: ambroxan 10% 0.80ml (ambergris glow); ethyl maltol 10% 0.40ml (sugar-cane sweet); Hedione 0.20ml + jasmine absolute 10% 0.10ml; safraleine 10% 0.15ml (saffron); Amberwood/Amber Xtreme 10% 0.10ml; Virginia cedarwood 0.10ml; fir balsam 10% 0.10ml; Evernyl 10% 0.05ml (oakmoss substitute).
Mix base-to-top in glass: Evernyl, fir, cedar, ambroxan, Amberwood, ethyl maltol, Hedione/jasmine, safraleine last. Shake 30s, rest 48h. Add 8.0ml alcohol (20% strength), shake, bottle in 10ml atomiser.
Macerate 3-4 weeks cool/dark, shaking daily week 1; blotter-test weekly—ready when raw saffron softens into warm sweet amber over dry cedar. If cloudy, chill overnight, coffee-filter.
Wear 2 sprays max—it projects (neck/wrists, don't rub); patch-test, avoid broken skin, keep from flame. Store upright/dark; use in a year.`;

if (entry.trim().length === 0 || [...entry].length < 1 || [...entry].length > 1000) {
  throw new Error(`entry length ${[...entry].length} outside gate 1-1000`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${[...entry].length} chars)`);
