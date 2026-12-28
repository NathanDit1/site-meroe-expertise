import type { Etape, Qui } from "@/lib/etapes";
import { t } from "@/lib/typo";

const COLONNES: { id: Qui; nom: string; place: string }[] = [
  { id: "vous", nom: "Vous", place: "lg:col-start-1" },
  { id: "meroe", nom: "Meroé Expertise", place: "lg:col-start-2" },
  { id: "etat", nom: "L'État", place: "lg:col-start-3" },
];

/** Le planning du dossier, comme un planning de chantier : une ligne par étape,
 *  placée dans la colonne de celui qui a la main. La nôtre est en grenat. */
export function Parcours({ etapes }: { etapes: Etape[] }) {
  return (
    <div className="relative">
      <div aria-hidden className="absolute inset-y-0 left-1/3 hidden w-1/3 bg-grenat lg:block" />
      <div aria-hidden className="relative hidden grid-cols-3 font-titre text-2xl lg:grid">
        {COLONNES.map((c, i) => <p key={c.id} className={`px-9 pt-9 pb-7 ${i === 1 ? "text-white" : i === 0 ? "pl-0" : ""}`}>{c.nom}</p>)}
      </div>
      <ol className="relative max-lg:border-b max-lg:border-trait">
        {etapes.map((e) => {
          const c = COLONNES.find((x) => x.id === e.qui)!;
          const nous = e.qui === "meroe";
          return (
            <li key={e.titre} className="grid border-t border-trait lg:grid-cols-3 lg:border-[#a9979d]">
              <div className={`${c.place} py-7 lg:px-9 lg:pb-10 ${nous ? "max-lg:-mx-5 max-lg:bg-grenat max-lg:px-5 text-white" : ""} ${e.qui === "vous" ? "lg:pl-0" : ""}`}>
                <p className={`mb-1.5 text-base lg:sr-only ${nous ? "" : "text-gris"}`}>{c.nom}</p>
                <h3 className="text-2xl">{t(e.titre)}</h3>
                <p className={`mt-2.5 max-w-[44ch] ${nous ? "" : "text-gris"}`}>{t(e.texte)}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
