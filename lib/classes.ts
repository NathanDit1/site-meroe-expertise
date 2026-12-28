import { AMPLEUR } from "./bareme.ts";
import { formatEuros } from "./calculs.ts";

/** Ce que change la lettre du DPE. Couleurs de l'échelle réglementaire.
 *  Location : loi Climat et résilience du 22 août 2021, métropole. */
export type Lettre = "A" | "B" | "C" | "D" | "E" | "F" | "G";
export type Classe = { lettre: Lettre; couleur: string; resume: string; aidee: boolean; aide: string; viser: string; location: string };

const maximum = formatEuros(AMPLEUR.plafondTravaux.troisClasses * AMPLEUR.taux.tresModestes);
const AIDE = `Oui, jusqu'à ${maximum} selon vos revenus`;
const SANS = "Non, elle est réservée aux classes E, F et G";

export const CLASSES: Classe[] = [
  { lettre: "A", couleur: "#00a06d", resume: "Votre logement consomme très peu d'énergie. Il n'y a rien d'urgent à faire.", aidee: false, aide: SANS, viser: "Rien à gagner", location: "Autorisée" },
  { lettre: "B", couleur: "#52b153", resume: "Votre logement est performant. Un entretien régulier suffit.", aidee: false, aide: SANS, viser: "Rien d'urgent", location: "Autorisée" },
  { lettre: "C", couleur: "#a5cc74", resume: "Votre logement est plutôt économe. Des travaux ciblés peuvent encore améliorer le confort.", aidee: false, aide: SANS, viser: "B, avec des travaux ciblés", location: "Autorisée" },
  { lettre: "D", couleur: "#f4e70f", resume: "Votre logement est dans la moyenne. Pour une seule amélioration, regardez les primes des fournisseurs d'énergie.", aidee: false, aide: SANS, viser: "C ou B, avec des travaux ciblés", location: "Autorisée" },
  { lettre: "E", couleur: "#f0b50f", resume: "Votre logement perd beaucoup de chaleur. C'est la première classe aidée pour une rénovation complète.", aidee: true, aide: AIDE, viser: "C ou mieux", location: "Autorisée jusqu'à fin 2033" },
  { lettre: "F", couleur: "#eb8235", resume: "Votre logement coûte cher à chauffer. Une rénovation complète est aidée, et le calendrier de location se rapproche.", aidee: true, aide: AIDE, viser: "D ou mieux", location: "Autorisée jusqu'à fin 2027" },
  { lettre: "G", couleur: "#d7221f", resume: "Votre logement est parmi les plus énergivores. C'est là que les travaux changent le plus la facture et le confort.", aidee: true, aide: AIDE, viser: "E ou mieux", location: "Interdite pour un nouveau bail depuis 2025" },
];
