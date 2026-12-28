import type { Etape, Qui } from "@/lib/etapes";
import { t } from "@/lib/typo";

/** Le parcours du dossier : un fil rouge qui passe dans la colonne de celui
 *  qui a la main. Chaque ligne trace son bout de fil jusqu'à la suivante. */
const COLONNES: { id: Qui; nom: string; long: string }[] = [
  { id: "vous", nom: "Vous", long: "Vous" },
  { id: "meroe", nom: "Meroé", long: "Meroé Expertise" },
  { id: "etat", nom: "État", long: "L'État" },
];
const position = (qui: Qui) => ((COLONNES.findIndex((c) => c.id === qui) + 0.5) / COLONNES.length) * 100;

export function Fil({ etapes, fond = false }: { etapes: Etape[]; fond?: boolean }) {
  const grille = "grid grid-cols-[8.5rem_1fr] gap-x-5 sm:grid-cols-[15rem_1fr] sm:gap-x-10";
  return (
    <div>
      <div aria-hidden className={`${grille} sticky top-[4.1rem] z-10 border-b-2 border-encre py-2 font-semibold ${fond ? "bg-voile" : "bg-white"}`}>
        <div className="grid grid-cols-3 text-center text-[0.82rem] sm:text-base">
          {COLONNES.map((c) => (
            <span key={c.id}>{c.nom}</span>
          ))}
        </div>
        <span className="text-base">Ce qui se passe</span>
      </div>
      <ol>
        {etapes.map((e, i) => {
          const x = position(e.qui);
          const suivante = etapes[i + 1];
          return (
            <li key={e.titre} className={grille}>
              <div aria-hidden className="relative">
                {COLONNES.map((c) => (
                  <div key={c.id} className="absolute inset-y-0 border-l border-trait" style={{ left: `${position(c.id)}%` }} />
                ))}
                {i === 0 && <div className="absolute top-0 h-8 border-l-4 border-accent" style={{ left: `calc(${x}% - 2px)` }} />}
                {suivante && (
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute top-8 h-full w-full overflow-visible">
                    <path
                      d={`M${x} 0C${x} 60 ${position(suivante.qui)} 40 ${position(suivante.qui)} 100`}
                      className="fill-none stroke-accent"
                      strokeWidth={4}
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                )}
                <span
                  className="absolute top-8 z-1 size-5 -translate-1/2 rounded-full border-4 border-accent bg-white"
                  style={{ left: `${x}%` }}
                />
              </div>
              <div className="pt-[1.1rem] pb-5">
                <h3 className="titre-3">
                  <span className="sr-only">{COLONNES.find((c) => c.id === e.qui)?.long} : </span>
                  {t(e.titre)}
                </h3>
                <p className="mt-1.5 max-w-[52ch] text-gris">{t(e.texte)}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
