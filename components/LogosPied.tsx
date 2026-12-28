import Link from "next/link";
import type { ReactNode } from "react";
import { AIDES } from "@/lib/aides";
import { CERTIFICATIONS } from "@/lib/certifications";
import { t } from "@/lib/typo";
import { AConfirmer } from "./Commun";
import { EmblemeAide } from "./EmblemeAide";
import { EmblemeCertification, LogoDia } from "./Emblemes";

type Cadre = { cadre: string; embleme: string; ajout?: string };

function Rangee({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <div>
      <p className="font-titre text-lg font-semibold">{titre}</p>
      <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-8 xl:grid-cols-4">{children}</ul>
    </div>
  );
}

const CASE = "flex gap-x-3.5 gap-y-3 max-sm:flex-col max-sm:items-start sm:items-center";

/** Le bas de page : les aides, puis les titres de l'équipe.
 *  `aide` et `titre` donnent aux emblèmes la forme propre à la proposition. */
export function LogosPied({ lienAide, aide, titre, epaisseur, clair = false }: { lienAide: (slug: string) => string; aide: Cadre; titre: Cadre; epaisseur?: number; clair?: boolean }) {
  return (
    <div className={`space-y-10 border-t pt-8 ${clair ? "border-white/30" : "border-trait"}`}>
      <Rangee titre="Les aides de l'Anah">
        {AIDES.map((a) => (
          <li key={a.slug} className={`group relative ${CASE}`}>
            <span className={`shrink-0 ${aide.cadre}`}>
              <EmblemeAide slug={a.slug} className={aide.embleme} epaisseur={epaisseur} ajout={aide.ajout} />
            </span>
            <span className="leading-snug">
              <Link href={lienAide(a.slug)} className="block font-semibold underline-offset-4 group-hover:underline after:absolute after:inset-0">{t(a.nom)}</Link>
              {a.accompagne ? "Nous montons le dossier" : "Nous vous orientons"}
            </span>
          </li>
        ))}
      </Rangee>
      {CERTIFICATIONS.length > 0 && (
        <Rangee titre="Agréments et certifications de l'équipe">
          {CERTIFICATIONS.map((c) => (
            <li key={c.id} className={CASE}>
              <span className={`shrink-0 ${titre.cadre}`}>
                <EmblemeCertification id={c.id} className={titre.embleme} epaisseur={epaisseur} />
              </span>
              <span className="leading-snug">
                <strong className="block font-semibold">{t(c.titre)}</strong>
                {c.qui}
              </span>
            </li>
          ))}
        </Rangee>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <LogoDia clair={clair} className="w-24" />
        {CERTIFICATIONS.some((c) => c.manque) && <p><AConfirmer>justificatifs de ces titres</AConfirmer></p>}
      </div>
    </div>
  );
}
