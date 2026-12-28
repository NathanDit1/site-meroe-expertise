import { AConfirmer } from "@/components/Commun";
import { EmblemeCertification, LogoDia } from "@/components/Emblemes";
import { CERTIFICATIONS } from "@/lib/certifications";
import { t } from "@/lib/typo";
import { Marque } from "./Entete";

/** Le cartouche : le cadre en bas d'un plan, où chacun met son nom et son tampon. */
export function Certifications() {
  return (
    <div className="border-2 border-encre bg-white">
      <ul className="grid gap-px bg-encre sm:grid-cols-2 lg:grid-cols-4">
        {CERTIFICATIONS.map((c) => (
          <li key={c.id} className="flex flex-col bg-white p-5 lg:p-6">
            <EmblemeCertification id={c.id} className="size-16" />
            <h3 className="titre-3 mt-5">{t(c.titre)}</h3>
            <p className="mt-1 font-semibold">{c.qui}</p>
            <p className="mt-2 text-base text-gris">{t(c.texte)}</p>
            {c.manque && <p className="mt-auto pt-4 text-base"><AConfirmer>{c.manque}</AConfirmer></p>}
          </li>
        ))}
      </ul>
      <div className="grid border-t-2 border-encre sm:grid-cols-3 sm:divide-x sm:divide-encre max-sm:divide-y max-sm:divide-encre">
        <div className="flex min-h-28 items-center justify-center p-5"><Marque /></div>
        <div className="flex min-h-28 items-center justify-center p-2"><LogoDia className="w-32" /></div>
        <p className="flex min-h-28 items-center justify-center p-5 font-titre text-lg leading-none font-bold [font-stretch:112%]">Meroé Architecture</p>
      </div>
    </div>
  );
}
