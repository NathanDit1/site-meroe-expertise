import { AConfirmer } from "@/components/Commun";
import { EmblemeCertification, LogoDia } from "@/components/Emblemes";
import { CERTIFICATIONS, type Embleme } from "@/lib/certifications";
import { t } from "@/lib/typo";

/** Un nombre de pétales par titre : aucun sceau n'est la copie d'un autre. */
const PETALES: Record<Embleme, number> = { accompagnement: 12, architecte: 8, diagnostics: 16, audit: 10 };

/** La trame gravée des diplômes : la même onde, décalée d'un cran à chaque tour. */
function guilloche(petales: number) {
  const tours = 5;
  return Array.from({ length: tours }, (_, k) => {
    const points = Array.from({ length: 241 }, (_, i) => {
      const a = (i / 240) * 2 * Math.PI;
      const r = 80 + 11 * Math.sin(petales * a + (k / tours) * 2 * Math.PI);
      return `${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)}`;
    });
    return `M${points.join("L")}Z`;
  }).join("");
}

function Sceau({ id }: { id: Embleme }) {
  return (
    <div className="relative grid size-36 place-items-center sm:size-44 text-grenat lg:size-48">
      <svg aria-hidden viewBox="0 0 200 200" className="absolute inset-0 fill-none stroke-current">
        <circle cx="100" cy="100" r="98" strokeWidth={1.2} />
        <circle cx="100" cy="100" r="94.5" strokeWidth={0.5} />
        <path d={guilloche(PETALES[id])} strokeWidth={0.55} />
        <circle cx="100" cy="100" r="65" strokeWidth={0.8} />
      </svg>
      <EmblemeCertification id={id} className="relative size-12 sm:size-16" epaisseur={1.4} />
    </div>
  );
}

export function Certifications() {
  return (
    <>
      <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 sm:gap-y-14 xl:grid-cols-4">
        {CERTIFICATIONS.map((c) => (
          <li key={c.id}>
            <Sceau id={c.id} />
            <h3 className="mt-6 text-2xl sm:mt-8">{t(c.titre)}</h3>
            <p className="mt-2 font-semibold">{c.qui}</p>
            <p className="mt-2 max-w-[34ch] text-gris">{t(c.texte)}</p>
            {c.manque && <p className="mt-4 text-base"><AConfirmer>{c.manque}</AConfirmer></p>}
          </li>
        ))}
      </ul>
      <div className="mt-16 flex flex-wrap items-center gap-x-14 gap-y-5 border-t border-trait pt-9">
        <LogoDia className="-ml-2 w-32" />
        <p className="font-titre text-2xl">Meroé Architecture</p>
      </div>
    </>
  );
}
