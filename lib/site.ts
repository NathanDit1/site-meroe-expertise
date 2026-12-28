/** Identité du site : une seule source pour les coordonnées et les noms.
 *  Une valeur à null n'est pas encore connue : rien d'inventé n'est affiché. */
export const SITE = {
  nom: "Meroé Expertise",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  enLigne: process.env.NEXT_PUBLIC_EN_LIGNE === "1",
  zone: "Île-de-France",
  telephone: null as { affiche: string; lien: string } | null,
  email: null as string | null,
  structureAgreee: null as string | null,
  numeroAgrement: null as string | null,
  liens: {
    diaExpert: "https://dia-expert.fr",
    franceRenov: "https://france-renov.gouv.fr",
    annuaire: "https://france-renov.gouv.fr/annuaires-professionnels",
  },
} as const;

export const FRANCE_RENOV_TEL = { affiche: "0 808 800 700", lien: "tel:0808800700" };

export const MENU = [
  { href: "/particuliers", label: "Particuliers" },
  { href: "/coproprietes", label: "Copropriétés" },
  { href: "/aides", label: "Les aides" },
  { href: "/etudes", label: "Les études" },
  { href: "/qui-sommes-nous", label: "Qui sommes-nous" },
] as const;

/** Proposition 3 : moins de pages, deux entrées mènent à une section de l'accueil. */
export const MENU_V3 = [
  { href: "/v3/particuliers", label: "Particuliers" },
  { href: "/v3/coproprietes", label: "Copropriétés" },
  { href: "/v3#aides", label: "Les aides" },
  { href: "/v3#equipe", label: "L'équipe" },
] as const;

/** Le site ne peut pas partir en ligne avec des trous dans les mentions clés. */
if (SITE.enLigne) {
  const manquants = (["structureAgreee", "numeroAgrement", "telephone", "email"] as const).filter((c) => !SITE[c]);
  if (manquants.length) throw new Error(`Mise en ligne impossible, à remplir dans lib/site.ts : ${manquants.join(", ")}`);
}
