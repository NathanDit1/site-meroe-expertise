export type Qui = "vous" | "meroe" | "etat";
export type Etape = { qui: Qui; titre: string; texte: string };

export const ETAPES_LOGEMENT: Etape[] = [
  { qui: "vous", titre: "Vous nous décrivez votre logement", texte: "Au téléphone ou par le formulaire. On vous dit si une aide est possible avant d'aller plus loin." },
  { qui: "etat", titre: "Vous voyez un conseiller France Rénov'", texte: "Ce rendez-vous gratuit est obligatoire avant toute demande. On vous aide à le préparer." },
  { qui: "meroe", titre: "On visite et on fait l'audit", texte: "L'audit énergétique donne la classe du logement et plusieurs scénarios de travaux chiffrés." },
  { qui: "vous", titre: "Vous choisissez les travaux", texte: "On compare les devis avec vous. Vous n'en signez aucun avant le dépôt du dossier." },
  { qui: "meroe", titre: "On monte le dossier d'aides", texte: "Plan de financement, pièces, vérifications. Vous relisez, puis la demande part depuis votre compte France Rénov'." },
  { qui: "etat", titre: "L'Anah donne sa réponse", texte: "Elle décide seule, et cela peut prendre plusieurs mois. On répond à ses questions." },
  { qui: "meroe", titre: "On suit le chantier", texte: "On vérifie que les travaux correspondent au dossier, jusqu'à la visite de fin." },
  { qui: "etat", titre: "L'aide est versée", texte: "L'Anah la verse sur votre compte, sur présentation des factures." },
];

export const ETAPES_COPRO: Etape[] = [
  { qui: "vous", titre: "Le conseil syndical nous présente l'immeuble", texte: "Nombre de lots, études déjà faites, date de la prochaine assemblée." },
  { qui: "meroe", titre: "On visite et on fait les études", texte: "Audit, DPE collectif, diagnostic global : seulement celles qui manquent." },
  { qui: "meroe", titre: "On chiffre plusieurs scénarios", texte: "Pour chacun : le coût, l'aide possible et ce qu'il reste à payer par lot." },
  { qui: "vous", titre: "L'assemblée générale vote", texte: "On vient présenter le projet et répondre aux questions des copropriétaires." },
  { qui: "meroe", titre: "On monte le dossier d'aides", texte: "Un seul dossier pour tout l'immeuble, au nom du syndicat des copropriétaires." },
  { qui: "etat", titre: "L'Anah donne sa réponse", texte: "Elle décide seule du montant. Le chantier s'organise à partir de là." },
  { qui: "meroe", titre: "On suit le chantier", texte: "Réunions, points avec le conseil syndical, réception des travaux." },
  { qui: "etat", titre: "L'aide est versée au syndicat", texte: "Elle réduit la part de chaque copropriétaire." },
];
