import test from "node:test";
import assert from "node:assert/strict";
import { estimerAmpleur, estimerCopro, obligationsCopro, plafondsFoyer } from "./calculs.ts";

test("plafonds de revenus par taille de foyer", () => {
  assert.deepEqual(plafondsFoyer(1), [24771, 30154, 42109]);
  assert.deepEqual(plafondsFoyer(5), [58323, 70999, 99799]);
  assert.deepEqual(plafondsFoyer(7), [58323 + 2 * 7335, 70999 + 2 * 8930, 99799 + 2 * 12635]);
});

test("ampleur : 32 000 € au maximum, jamais 40 000", () => {
  const r = estimerAmpleur({ categorie: "tresModestes", gain: "troisClasses", travauxHT: 80000 });
  assert.equal(r.aide, 32000);
  assert.equal(Math.round(r.reste), 52400);
});

test("ampleur : exemple à 25 000 € HT et deux classes", () => {
  const aide = (categorie: Parameters<typeof estimerAmpleur>[0]["categorie"]) =>
    estimerAmpleur({ categorie, gain: "deuxClasses", travauxHT: 25000 }).aide;
  assert.equal(aide("tresModestes"), 20000);
  assert.equal(aide("modestes"), 15000);
  assert.equal(aide("intermediaires"), 11250);
  assert.equal(aide("superieurs"), 2500);
});

test("ampleur : le plafond dépend du gain", () => {
  assert.equal(estimerAmpleur({ categorie: "modestes", gain: "deuxClasses", travauxHT: 60000 }).aide, 18000);
  assert.equal(estimerAmpleur({ categorie: "modestes", gain: "troisClasses", travauxHT: 60000 }).aide, 24000);
});

test("copropriété : taux, bonus et accompagnement", () => {
  const r = estimerCopro({ logements: 30, gain: "gain50", passoire: true });
  assert.equal(Math.round(r.taux * 100), 55);
  assert.equal(r.plafondTravaux, 750000);
  assert.equal(Math.round(r.aideMax), 412500);
  assert.equal(r.aideAccompagnementMax, 9000);
  assert.equal(estimerCopro({ logements: 20, gain: "gain35", passoire: false }).aideAccompagnementMax, 10000);
  assert.equal(estimerCopro({ logements: 4, gain: "gain35", passoire: false }).aideAccompagnementMax, 3000);
});

test("obligations de l'immeuble", () => {
  assert.deepEqual(obligationsCopro(1972, 2027), { age: 55, dpeCollectif: "oui", planTravaux: "oui", eligibleAide: true });
  assert.equal(obligationsCopro(2014, 2027).dpeCollectif, "a-verifier");
  assert.equal(obligationsCopro(2012, 2027).planTravaux, "a-verifier");
  assert.deepEqual(obligationsCopro(2020, 2027), { age: 7, dpeCollectif: "non", planTravaux: "non", eligibleAide: false });
});
