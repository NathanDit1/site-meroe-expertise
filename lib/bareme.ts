/** TOUS les montants d'aides du site sont ici. Quand un barème change, on ne
 *  modifie que ce fichier, puis `npm test`.
 *
 *  Taux et plafonds de travaux : barème 2026 (guide de l'Anah). Les taux 2027
 *  n'étaient pas publiés le 28 décembre 2026.
 *  Plafonds de revenus : 2027 (circulaire de l'Anah du 23 novembre 2026, lue
 *  via LégiFiscal ; à recontrôler sur le site de l'Anah avant le lancement). */

export const VERIFIE_LE = "28 décembre 2026";

export type Categorie = "tresModestes" | "modestes" | "intermediaires" | "superieurs";
export const CATEGORIES: Categorie[] = ["tresModestes", "modestes", "intermediaires", "superieurs"];

export const NOM_CATEGORIE: Record<Categorie, string> = {
  tresModestes: "très modestes",
  modestes: "modestes",
  intermediaires: "intermédiaires",
  superieurs: "supérieurs",
};

type Plafond = [tresModestes: number, modestes: number, intermediaires: number];

/** Revenu fiscal de référence maximum, Île-de-France, 2027. */
export const PLAFONDS_IDF: { parFoyer: Plafond[]; parPersonneEnPlus: Plafond } = {
  parFoyer: [
    [24771, 30154, 42109],
    [36367, 44256, 61901],
    [43662, 53153, 74059],
    [50979, 62063, 87167],
    [58323, 70999, 99799],
  ],
  parPersonneEnPlus: [7335, 8930, 12635],
};

export const AMPLEUR = {
  taux: { tresModestes: 0.8, modestes: 0.6, intermediaires: 0.45, superieurs: 0.1 } as Record<Categorie, number>,
  /** Total des aides, en part du coût TTC, à ne pas dépasser. */
  ecretement: { tresModestes: 1, modestes: 0.9, intermediaires: 0.8, superieurs: 0.5 } as Record<Categorie, number>,
  plafondTravaux: { deuxClasses: 30000, troisClasses: 40000 },
  accompagnement: {
    plafondTTC: 2000,
    taux: { tresModestes: 1, modestes: 0.8, intermediaires: 0.4, superieurs: 0.2 } as Record<Categorie, number>,
  },
  tva: 0.055,
};

export const COPRO = {
  taux: { gain35: 0.3, gain50: 0.45 },
  bonusPassoire: 0.1,
  plafondParLogement: 25000,
  ageMinimum: 15,
  accompagnement: {
    taux: 0.5,
    seuilPetite: 20,
    plafondPetite: 1000,
    plafondGrande: 600,
    minimum: 3000,
  },
};

export const ADAPT = { taux: { tresModestes: 0.7, modestes: 0.5 }, plafondTravaux: 22000 };
export const DECENT = { taux: { tresModestes: 0.8, modestes: 0.6 }, plafondTravaux: 70000 };
