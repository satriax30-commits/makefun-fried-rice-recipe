// Golden-Crust Lap Cheong Fried Rice — a complete fried rice recipe.
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no clock, no randomness, Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `GOLDEN-CRUST LAP CHEONG FRIED RICE

Rice: 2 cups cold day-old jasmine rice, clumps broken. Sauce: 2 tbsp light soy, 1 tbsp kecap manis, 1 tsp fish sauce, 1 tsp sesame oil. Protein: 2 lap cheong (Chinese sausage), 6 shrimp. Veg: 1/2 cup peas, 1 carrot, 3 spring onions. Egg: 2 eggs, beaten. Aromatics: 4 garlic cloves, 2 shallots, 1 thumb ginger, 1 chilli.

1. Wok on highest heat till smoking, 2 min. 2 tbsp oil; fry lap cheong 90 sec; scramble eggs 30 sec, remove. 2. Fry garlic, shallots, ginger, chilli 45 sec; add carrot, peas, 1 min. 3. Tip in rice, press flat, leave 60 sec for a golden crust. 4. Sauce round the rim, toss 2 min; fold in egg, onions, shrimp, 60 sec till pink.

Variations: 150 g smoked ham + 1 spoon sambal matah; or meat-free, 200 g smoked tofu + fried egg.

Tips: cold day-old rice only — warm rice steams and clumps. One thin layer, screaming-hot wok; crowded woks steam. Sauce on the rim, never the rice — caramelised on metal, not soaked in grains.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
