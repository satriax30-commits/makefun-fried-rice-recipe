# Golden-Crust Lap Cheong Fried Rice

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![rank](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/satriax30-commits/makefun-fried-rice-recipe/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![reward](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/satriax30-commits/makefun-fried-rice-recipe/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)

Entry for the make.fun bounty
[The Seriously Upgraded Fried Rice Recipe](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
($2, 1st place takes all).

Badges are live — rank and reward badges point at `satriax30-commits/makefun-fried-rice-recipe` and all three return HTTP 200.

## The recipe

`main.ts` (Node 22, stdlib only, deterministic — no network, clock or
randomness) writes one complete fried rice recipe to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`):

**Golden-Crust Lap Cheong Fried Rice** — 976 characters of a 1000-character
budget. Day-old jasmine rice, a four-part sauce (light soy, kecap manis,
fish sauce, sesame oil), lap cheong Chinese sausage plus shrimp, peas,
carrot and spring onions, two eggs, and garlic, shallots, ginger and chilli.

## The approach

Most fried rice recipes are the same soy-and-egg formula. The upgrade here
is a real technique, not a garnish:

1. **The crust.** After the aromatics and vegetables, the rice is tipped in,
   pressed flat, and left untouched for 60 seconds over the highest heat so
   a golden crust forms on the bottom — the smoky, separate-grain payoff
   that makes plain rice taste like something new.
2. **Sauce round the rim, never on the rice.** It hits the screaming-hot
   metal first and caramelises there instead of soaking the grains, so the
   rice stays separate and never soggy.
3. **Exact amounts, exact times.** Every ingredient is measured, every step
   carries a heat level and a time (90 seconds for the lap cheong, 30 for
   the eggs, 45 for the aromatics, 60 for the crust), so a first-time cook
   never has to guess.

Two variations (smoked ham + sambal matah; meat-free smoked tofu + fried
egg) and three tips (cold day-old rice only; one thin layer in a
screaming-hot wok; sauce on the rim, never the rice) complete the entry.

## Run it

```sh
node main.ts
# writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

## License

MIT — see [LICENSE](LICENSE).
