import { AMPLEUR, COPRO, PLAFONDS_IDF, type Categorie } from "./bareme.ts";

const euros = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
export const formatEuros = (n: number) => `${euros.format(Math.round(n))} €`;
export const formatTaux = (n: number) => `${Math.round(n * 100)} %`;

/** Les trois plafonds de revenus du foyer, dans l'ordre croissant. */
export function plafondsFoyer(personnes: number): [number, number, number] {
  const { parFoyer, parPersonneEnPlus } = PLAFONDS_IDF;
  const n = Math.max(1, Math.floor(personnes));
  const base = parFoyer[Math.min(n, parFoyer.length) - 1];
  const enPlus = Math.max(0, n - parFoyer.length);
  return [0, 1, 2].map((i) => base[i] + enPlus * parPersonneEnPlus[i]) as [number, number, number];
}

export function estimerAmpleur(o: { categorie: Categorie; gain: "deuxClasses" | "troisClasses"; travauxHT: number }) {
  const plafond = AMPLEUR.plafondTravaux[o.gain];
  const taux = AMPLEUR.taux[o.categorie];
  const travauxTTC = o.travauxHT * (1 + AMPLEUR.tva);
  const aide = Math.min(Math.min(o.travauxHT, plafond) * taux, travauxTTC * AMPLEUR.ecretement[o.categorie]);
  return { taux, plafond, travauxTTC, aide, reste: travauxTTC - aide };
}

export function estimerCopro(o: { logements: number; gain: "gain35" | "gain50"; passoire: boolean }) {
  const taux = COPRO.taux[o.gain] + (o.passoire ? COPRO.bonusPassoire : 0);
  const plafondTravaux = COPRO.plafondParLogement * o.logements;
  const a = COPRO.accompagnement;
  const parLogement = o.logements <= a.seuilPetite ? a.plafondPetite : a.plafondGrande;
  return {
    taux,
    plafondTravaux,
    aideMax: plafondTravaux * taux,
    aideAccompagnementMax: Math.max(a.minimum, parLogement * o.logements * a.taux),
  };
}

export type Obligation = "oui" | "non" | "a-verifier";

/** Règles de métropole. Le DPE collectif vise les permis déposés avant 2013,
 *  le plan pluriannuel les immeubles de plus de 15 ans. L'année de construction
 *  ne donne pas la date du permis : autour de 2013, on ne tranche pas. */
export function obligationsCopro(anneeConstruction: number, anneeEnCours: number) {
  const age = anneeEnCours - anneeConstruction;
  const dpeCollectif: Obligation =
    anneeConstruction <= 2012 ? "oui" : anneeConstruction <= 2015 ? "a-verifier" : "non";
  const planTravaux: Obligation = age > 15 ? "oui" : age === 15 ? "a-verifier" : "non";
  return { age, dpeCollectif, planTravaux, eligibleAide: age >= COPRO.ageMinimum };
}
