/** Textes communs aux trois propositions. */

export const QUESTIONS_ACCUEIL: [string, string][] = [
  ["Est-ce que je peux commencer les travaux tout de suite ?", "Non, si vous voulez une aide. Le dossier doit être déposé avant de signer un devis ou de commencer le chantier."],
  ["Combien coûte l'accompagnement ?", "Pour un logement, l'Anah en rembourse de 20 % à 100 % selon vos revenus, dans la limite de 2 000 € TTC. Vous connaissez le prix et votre part avant de signer."],
  ["Pouvez-vous me garantir l'aide ?", "Non, et personne ne le peut. L'Anah décide seule. Notre travail est de présenter un dossier complet et conforme."],
  ["Est-ce que vous réalisez les travaux ?", "Non. Un accompagnateur agréé n'a pas le droit de faire les travaux. Vous choisissez les entreprises, et nous comparons les devis avec vous."],
];

export const QUESTIONS_COPRO: [string, string][] = [
  ["L'accompagnement est-il obligatoire ?", "Oui, pour obtenir MaPrimeRénov' Copropriété. L'Anah en rembourse la moitié, dans une limite par logement."],
  ["Et si l'assemblée vote non ?", "Les études restent utiles : elles répondent aux obligations de l'immeuble et servent de base pour un projet plus petit ou un nouveau vote."],
];

export const ETUDES = [
  { id: "audit", nom: "Audit énergétique", question: "Quels travaux faire, dans quel ordre ?", contenu: "Une visite, un calcul de la consommation et plusieurs scénarios de travaux chiffrés.", qui: "Indispensable pour demander MaPrimeRénov' rénovation d'ampleur." },
  { id: "dpe-collectif", nom: "DPE collectif", question: "Quelle est la classe de l'immeuble ?", contenu: "Une étiquette de A à G pour tout le bâtiment, avec des pistes d'amélioration.", qui: "Obligatoire pour les copropriétés dont le permis de construire date d'avant 2013." },
  { id: "plan-pluriannuel", nom: "Plan pluriannuel de travaux", question: "Que faudra-t-il payer dans les dix ans ?", contenu: "La liste des travaux à prévoir, leur calendrier et leur coût, présentée à l'assemblée générale.", qui: "Un projet de plan est obligatoire pour les copropriétés de plus de 15 ans." },
  { id: "dtg", nom: "Diagnostic technique global", question: "Dans quel état est l'immeuble ?", contenu: "Un bilan complet du bâti et des équipements. Il peut servir de base au plan pluriannuel.", qui: "Obligatoire quand un immeuble de plus de dix ans passe en copropriété. Utile dans les autres cas." },
];
