import { SITE } from "./site";

export type Embleme = "accompagnement" | "architecte" | "diagnostics" | "audit";

/** Les titres de l'équipe, chacun au nom de celui qui le porte.
 *  `manque` : ce qu'il faut recevoir avant de l'afficher en ligne. Quand la preuve
 *  est reçue, mettre null. Les logos officiels (Anah, RGE, Ordre) ont chacun leurs
 *  règles d'usage : ils ne remplacent nos dessins qu'avec l'accord de leur titulaire. */
const TOUTES: { id: Embleme; titre: string; qui: string; texte: string; manque: string | null }[] = [
  {
    id: "accompagnement",
    titre: "Mon Accompagnateur Rénov'",
    qui: SITE.structureAgreee ?? "Structure agréée",
    texte: "L'agrément de l'Anah, obligatoire pour accompagner une rénovation d'ampleur.",
    manque: SITE.structureAgreee && SITE.numeroAgrement ? null : "nom de la structure et numéro",
  },
  {
    id: "architecte",
    titre: "Architecte inscrit à l'Ordre",
    qui: "Meroé Architecture",
    texte: "L'inscription sans laquelle personne ne peut porter le titre d'architecte.",
    manque: "numéro d'inscription",
  },
  {
    id: "diagnostics",
    titre: "Diagnostiqueurs certifiés LCP",
    qui: "DIA Expert",
    texte: "Une certification de personnes pour le DPE, l'amiante, le plomb, le gaz et l'électricité.",
    manque: "certificats à jour",
  },
  {
    id: "audit",
    titre: "Audit énergétique",
    qui: "DIA Expert",
    texte: "La qualification demandée pour que l'audit serve au dossier d'aides.",
    manque: "qualification",
  },
];

export const CERTIFICATIONS = TOUTES.filter((c) => !SITE.enLigne || !c.manque);
