import { ADAPT, AMPLEUR, COPRO, DECENT } from "./bareme.ts";
import { estimerAmpleur, estimerCopro, formatEuros, formatTaux } from "./calculs.ts";

export type Aide = {
  slug: string;
  nom: string;
  situation: string;
  montant: string;
  titre: string;
  reponse: string;
  description: string;
  /** false : Meroé informe mais ne monte pas ces dossiers. */
  accompagne: boolean;
  chiffres: [libelle: string, valeur: string][];
  pour: string[];
  pasPour: string[];
  exemple?: { titre: string; lignes: [string, string][]; note: string };
  questions: [question: string, reponse: string][];
  sources: [nom: string, url: string][];
};

const maison = estimerAmpleur({ categorie: "modestes", gain: "troisClasses", travauxHT: 50000 });
const immeuble = estimerCopro({ logements: 30, gain: "gain50", passoire: true });
const { deuxClasses, troisClasses } = AMPLEUR.plafondTravaux;
const maxAmpleur = formatEuros(troisClasses * AMPLEUR.taux.tresModestes);

const GUIDE: [string, string] = ["Anah, guide des aides 2026", "https://www.anah.gouv.fr"];
const FR: [string, string] = ["France Rénov'", "https://france-renov.gouv.fr"];

export const AIDES: Aide[] = [
  {
    slug: "renovation-ampleur",
    nom: "MaPrimeRénov' rénovation d'ampleur",
    situation: "Votre logement est classé E, F ou G",
    montant: `Jusqu'à ${maxAmpleur}`,
    titre: "MaPrimeRénov' pour une rénovation d'ampleur",
    reponse: `L'État paie de ${formatTaux(AMPLEUR.taux.superieurs)} à ${formatTaux(AMPLEUR.taux.tresModestes)} de vos travaux selon vos revenus, si votre logement classé E, F ou G gagne au moins deux classes.`,
    description: "Conditions, montants et étapes de MaPrimeRénov' pour une rénovation d'ampleur en Île-de-France, avec un calcul selon vos revenus.",
    accompagne: true,
    chiffres: [
      ["Part des travaux payée", `${formatTaux(AMPLEUR.taux.superieurs)} à ${formatTaux(AMPLEUR.taux.tresModestes)}`],
      ["Travaux pris en compte, deux classes gagnées", `${formatEuros(deuxClasses)} HT au plus`],
      ["Travaux pris en compte, trois classes ou plus", `${formatEuros(troisClasses)} HT au plus`],
      ["Accompagnement remboursé", `${formatTaux(AMPLEUR.accompagnement.taux.superieurs)} à ${formatTaux(AMPLEUR.accompagnement.taux.tresModestes)} de ${formatEuros(AMPLEUR.accompagnement.plafondTTC)}`],
    ],
    pour: [
      "Vous êtes propriétaire, que vous habitiez le logement ou que vous le louiez",
      "C'est une résidence principale de plus de 15 ans, classée E, F ou G",
      "Les travaux font gagner au moins deux classes, avec au moins deux gestes d'isolation",
      "Les entreprises sont labellisées RGE",
    ],
    pasPour: [
      "Une résidence secondaire",
      "Un logement déjà classé A, B, C ou D",
      "Une pompe à chaleur seule, ou des fenêtres seules",
      "Des travaux déjà commencés ou un devis déjà signé",
    ],
    exemple: {
      titre: "Une maison, 50 000 € HT de travaux, trois classes gagnées, revenus modestes",
      lignes: [
        ["Travaux, TVA comprise", formatEuros(maison.travauxTTC)],
        ["Travaux pris en compte", `${formatEuros(maison.plafond)} HT`],
        [`Aide à ${formatTaux(maison.taux)}`, formatEuros(maison.aide)],
        ["Reste à payer", formatEuros(maison.reste)],
      ],
      note: "Exemple calculé, pas un vrai dossier. Le reste à payer peut être financé par un éco-prêt à taux zéro.",
    },
    questions: [
      ["Puis-je signer un devis pour réserver l'entreprise ?", "Non. Un devis signé avant le dépôt du dossier peut faire refuser l'aide."],
      ["Puis-je garder ma chaudière au gaz ?", "Pas en maison individuelle. Après les travaux, le chauffage et l'eau chaude ne doivent plus fonctionner au gaz ni au fioul."],
      ["L'accompagnateur est-il obligatoire ?", "Oui. La loi impose un accompagnateur agréé par l'État, qui n'a pas le droit de réaliser les travaux lui-même."],
    ],
    sources: [GUIDE, ["ANIL, Mon Accompagnateur Rénov'", "https://www.anil.org/aj-renovation-energetique-accompagnateur-renov/"], FR],
  },
  {
    slug: "copropriete",
    nom: "MaPrimeRénov' Copropriété",
    situation: "Votre immeuble a besoin de travaux",
    montant: `${formatTaux(COPRO.taux.gain35)} ou ${formatTaux(COPRO.taux.gain50)} des travaux`,
    titre: "MaPrimeRénov' Copropriété",
    reponse: `L'État paie ${formatTaux(COPRO.taux.gain35)} ou ${formatTaux(COPRO.taux.gain50)} des travaux votés pour l'immeuble, dans la limite de ${formatEuros(COPRO.plafondParLogement)} de travaux par logement. Tous les copropriétaires en profitent, quels que soient leurs revenus.`,
    description: "Taux, plafonds et conditions de MaPrimeRénov' Copropriété, avec un exemple chiffré pour un immeuble de 30 logements.",
    accompagne: true,
    chiffres: [
      ["Gain d'énergie d'au moins 35 %", `${formatTaux(COPRO.taux.gain35)} des travaux`],
      ["Gain d'énergie d'au moins 50 %", `${formatTaux(COPRO.taux.gain50)} des travaux`],
      ["Immeuble classé F ou G qui atteint D", `${COPRO.bonusPassoire * 100} points de plus`],
      ["Accompagnement remboursé", `${formatTaux(COPRO.accompagnement.taux)}, dans une limite par logement`],
    ],
    pour: [
      "L'immeuble a au moins 15 ans",
      "La copropriété est inscrite au registre national, et sa fiche est à jour",
      "Les logements sont surtout des résidences principales : 65 % des lots jusqu'à 20 lots, 75 % au-delà",
      "Les travaux font gagner au moins 35 % d'énergie",
    ],
    pasPour: [
      "Un ravalement sans isolation",
      "Un immeuble de moins de 15 ans",
      "Une copropriété surtout composée de bureaux, de commerces ou de résidences secondaires",
      "Un copropriétaire qui demande déjà une aide pour les mêmes travaux chez lui",
    ],
    exemple: {
      titre: "Un immeuble de 30 logements classé F, qui gagne 50 % d'énergie et atteint D",
      lignes: [
        ["Travaux pris en compte, au plus", `${formatEuros(immeuble.plafondTravaux)} HT`],
        ["Taux, bonus compris", formatTaux(immeuble.taux)],
        ["Aide aux travaux, au plus", formatEuros(immeuble.aideMax)],
        ["Aide pour l'accompagnement, au plus", formatEuros(immeuble.aideAccompagnementMax)],
      ],
      note: "Exemple calculé, pas un vrai dossier. L'aide réelle dépend du montant des travaux votés.",
    },
    questions: [
      ["Faut-il que tout le monde soit d'accord ?", "Non. C'est l'assemblée générale qui vote, avec les règles de majorité prévues pour ces travaux."],
      ["Qui demande l'aide ?", "Le syndic, au nom du syndicat des copropriétaires. Nous préparons le dossier avec lui."],
      ["Les bailleurs y ont-ils droit ?", "Oui. L'aide va à l'immeuble. Elle profite donc aux propriétaires qui louent comme à ceux qui habitent sur place."],
    ],
    sources: [["ANIL, MaPrimeRénov' Copropriété", "https://www.anil.org/aj-maprimerenov-copropriete/"], GUIDE, FR],
  },
  {
    slug: "maprimeadapt",
    nom: "MaPrimeAdapt'",
    situation: "Vous adaptez un logement à l'âge ou au handicap",
    montant: `Jusqu'à ${formatEuros(ADAPT.plafondTravaux * ADAPT.taux.tresModestes)}`,
    titre: "MaPrimeAdapt', pour rester chez soi",
    reponse: `L'État paie ${formatTaux(ADAPT.taux.modestes)} ou ${formatTaux(ADAPT.taux.tresModestes)} des travaux qui adaptent le logement à l'âge ou au handicap, dans la limite de ${formatEuros(ADAPT.plafondTravaux)} HT de travaux.`,
    description: "Qui a droit à MaPrimeAdapt', pour quels travaux et pour quel montant, et à qui s'adresser.",
    accompagne: false,
    chiffres: [
      ["Revenus très modestes", `${formatTaux(ADAPT.taux.tresModestes)} des travaux`],
      ["Revenus modestes", `${formatTaux(ADAPT.taux.modestes)} des travaux`],
      ["Travaux pris en compte", `${formatEuros(ADAPT.plafondTravaux)} HT au plus`],
    ],
    pour: [
      "Vous avez 70 ans ou plus",
      "Ou entre 60 et 69 ans, avec une perte d'autonomie attestée",
      "Ou une situation de handicap reconnue, à tout âge",
      "Vos revenus sont modestes ou très modestes, que vous soyez propriétaire ou locataire",
    ],
    pasPour: ["Des revenus intermédiaires ou supérieurs", "Une rénovation de salle de bains sans besoin d'adaptation"],
    questions: [
      ["Quels travaux sont concernés ?", "Une douche de plain-pied, un monte-escalier, une rampe, des portes élargies, par exemple."],
      ["Faut-il être accompagné ?", "Oui, par une structure habilitée pour cette aide. Un conseiller France Rénov' vous donne la liste."],
    ],
    sources: [GUIDE, FR],
  },
  {
    slug: "logement-decent",
    nom: "Ma Prime Logement Décent",
    situation: "Votre logement est très abîmé ou insalubre",
    montant: `Jusqu'à ${formatEuros(DECENT.plafondTravaux * DECENT.taux.tresModestes)}`,
    titre: "Ma Prime Logement Décent",
    reponse: `L'État paie ${formatTaux(DECENT.taux.modestes)} ou ${formatTaux(DECENT.taux.tresModestes)} des travaux qui remettent en état un logement très dégradé, dans la limite de ${formatEuros(DECENT.plafondTravaux)} HT de travaux.`,
    description: "Conditions et montants de Ma Prime Logement Décent pour un logement très dégradé ou insalubre, et à qui s'adresser.",
    accompagne: false,
    chiffres: [
      ["Revenus très modestes", `${formatTaux(DECENT.taux.tresModestes)} des travaux`],
      ["Revenus modestes", `${formatTaux(DECENT.taux.modestes)} des travaux`],
      ["Travaux pris en compte", `${formatEuros(DECENT.plafondTravaux)} HT au plus`],
    ],
    pour: [
      "Vous êtes propriétaire et vous habitez le logement",
      "Il a plus de 15 ans, et il est très dégradé ou insalubre",
      "Vos revenus sont modestes ou très modestes",
      "Le logement atteint au moins la classe E après les travaux",
    ],
    pasPour: ["Un simple rafraîchissement", "Des revenus intermédiaires ou supérieurs"],
    questions: [
      ["Qui constate l'état du logement ?", "Un professionnel, avec une grille d'évaluation. Votre mairie ou un conseiller France Rénov' vous oriente."],
      ["Faut-il être accompagné ?", "Oui, par un maître d'œuvre ou par une structure agréée ou habilitée."],
    ],
    sources: [GUIDE, FR],
  },
];

export const trouverAide = (slug: string) => AIDES.find((a) => a.slug === slug);
