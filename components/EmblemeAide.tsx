/** Un dessin maison par aide, sur la même trame que les certifications.
 *  L'Anah n'autorise pas les professionnels à afficher son logo ni celui de
 *  MaPrimeRénov' : ces dessins ne doivent pas y ressembler.
 *  `ajout` colore la partie qui dit ce que l'aide finance. */
const DESSINS: Record<string, { trait: string; ajout: string }> = {
  // une maison, et l'isolant qui l'enveloppe
  "renovation-ampleur": { trait: "M13 25v15h22V25M10 27l14-12 14 12M21 40v-8h6v8", ajout: "M4 22 24 5l20 17M6 28v12M42 28v12" },
  // la même enveloppe, autour d'un immeuble
  copropriete: { trait: "M14 41V13h20v28M20 20h.01M28 20h.01M20 27h.01M28 27h.01M21 41v-7h6v7", ajout: "M7 41V6h34v35" },
  // un escalier et la main courante qu'on ajoute
  maprimeadapt: { trait: "M6 41h9v-7h9v-7h9v-7h9v21H6", ajout: "M9 28 33 9h9M15 24v5M33 9v6" },
  // un mur, et la brique qu'on remet
  "logement-decent": { trait: "M6 10h36v28H6zM6 19.3h36M6 28.6h36M18 10v9.3M32 10v9.3M12 19.3v9.3M36 19.3v9.3M18 28.6V38M32 28.6V38", ajout: "M12 19.3h24v9.3H12z" },
};

export function EmblemeAide({ slug, className = "", epaisseur = 2, ajout = "fill-none stroke-accent" }: { slug: string; className?: string; epaisseur?: number; ajout?: string }) {
  const d = DESSINS[slug];
  if (!d) return null;
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={`fill-none stroke-current ${className}`} strokeWidth={epaisseur} strokeLinecap="round" strokeLinejoin="round">
      <path d={d.trait} />
      <path d={d.ajout} className={ajout} strokeWidth={epaisseur * 1.35} />
    </svg>
  );
}
