/** Contrôle de la demande de contact, partagé par le formulaire et l'API. */
export type Profil = "particulier" | "copropriete";
export type Erreurs = Record<string, string>;

const LIBELLES: Record<string, string> = {
  nom: "Nom", telephone: "Téléphone", email: "E-mail", commune: "Commune", logement: "Logement", classe: "Classe énergie",
  fonction: "Fonction", lots: "Nombre de logements", etudes: "Études déjà faites", assemblee: "Prochaine assemblée", message: "Projet",
};
const CHAMPS: Record<Profil, string[]> = {
  particulier: ["nom", "telephone", "email", "commune", "logement", "classe", "message"],
  copropriete: ["nom", "fonction", "telephone", "email", "commune", "lots", "etudes", "assemblee", "message"],
};

export function verifierDemande(brut: Record<string, unknown>) {
  const profil: Profil = brut.profil === "copropriete" ? "copropriete" : "particulier";
  const v: Record<string, string> = {};
  for (const champ of CHAMPS[profil]) {
    const max = champ === "message" ? 3000 : 200;
    const texte = typeof brut[champ] === "string" ? brut[champ].trim().slice(0, max) : "";
    v[champ] = champ === "message" ? texte : texte.replace(/[\r\n]+/g, " ");
  }
  const erreurs: Erreurs = {};
  if (!v.nom) erreurs.nom = "Indiquez votre nom.";
  if (!v.commune) erreurs.commune = profil === "copropriete" ? "Indiquez la commune de l'immeuble." : "Indiquez la commune du logement.";
  if (!v.telephone && !v.email) erreurs.telephone = "Indiquez un téléphone ou un e-mail pour qu'on puisse vous répondre.";
  if (v.telephone && !/^\+?\d{9,14}$/.test(v.telephone.replace(/[\s.()-]/g, ""))) erreurs.telephone = "Ce numéro semble incomplet. Exemple : 06 12 34 56 78.";
  if (v.email && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(v.email)) erreurs.email = "Cette adresse semble incomplète. Exemple : nom@exemple.fr.";
  if (v.lots && !/^\d{1,4}$/.test(v.lots)) erreurs.lots = "Indiquez un nombre, par exemple 30.";
  const texte = CHAMPS[profil].filter((c) => v[c]).map((c) => `${LIBELLES[c]} : ${v[c]}`).join("\n");
  return { profil, valeurs: v, erreurs, texte, valide: Object.keys(erreurs).length === 0 };
}
