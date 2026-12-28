import Image from "next/image";
import type { Embleme } from "@/lib/certifications";
import { SITE } from "@/lib/site";
import dia from "@/logos/dia-expert.webp";
import diaClair from "@/logos/dia-expert-clair.webp";
import lcp from "@/logos/lcp.png";

/** Dessins maison, sur une trame de 48. `ajout` colore la partie qui porte le sens. */
const DESSINS: Record<Exclude<Embleme, "diagnostics">, { trait: string; ajout: string }> = {
  // une maison, et le chemin qu'on fait ensemble jusqu'à la porte
  accompagnement: { trait: "M6 22 24 7l18 15M10 19v20h28V19", ajout: "M24 39V28M24 28c0-5 7-5 7-9M20 39h8" },
  // un compas ouvert et l'arc qu'il trace
  architecte: { trait: "M24 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM22.5 10.6 11 41M25.5 10.6 37 41M16.5 26.5h15", ajout: "M5 34c10 9 28 9 38 0" },
  // l'échelle du diagnostic, de la meilleure classe à la moins bonne
  audit: { trait: "M7 20h17l4 4-4 4H7zM7 32h24l4 4-4 4H7z", ajout: "M7 8h10l4 4-4 4H7z" },
};

export function EmblemeCertification({ id, className = "", epaisseur = 2, ajout = "stroke-accent" }: { id: Embleme; className?: string; epaisseur?: number; ajout?: string }) {
  if (id === "diagnostics") return <Image src={lcp} alt="" className={`object-contain ${className}`} />;
  const d = DESSINS[id];
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={`fill-none stroke-current ${className}`} strokeWidth={epaisseur} strokeLinecap="round" strokeLinejoin="round">
      <path d={d.trait} />
      <path d={d.ajout} className={ajout} />
    </svg>
  );
}

export function LogoDia({ clair = false, className = "" }: { clair?: boolean; className?: string }) {
  return (
    <a href={SITE.liens.diaExpert} className="inline-flex min-h-11 items-center">
      <Image src={clair ? diaClair : dia} alt="DIA Expert" className={`h-auto ${className}`} />
    </a>
  );
}
