import Link from "next/link";
import { AIDES } from "@/lib/aides";
import { VERIFIE_LE } from "@/lib/bareme";
import type { NomPhoto } from "@/lib/photos";
import { t } from "@/lib/typo";
import { EmblemeAide } from "../EmblemeAide";
import { Photo } from "../Photo";

export const PHOTO_AIDE: Record<string, NomPhoto> = {
  "renovation-ampleur": "isolation",
  copropriete: "balcons",
  maprimeadapt: "douche",
  "logement-decent": "degrade",
};

export function ListeAides() {
  return (
    <>
      <ul className="space-y-10 lg:space-y-6">
        {AIDES.map((a) => (
          <li key={a.slug} className="group relative grid gap-5 sm:grid-cols-[14rem_1fr] sm:items-center sm:gap-8 lg:grid-cols-[18rem_1fr_16rem]">
            <div className="relative aspect-16/10 overflow-hidden rounded-xl">
              <Photo nom={PHOTO_AIDE[a.slug]} sizes="(min-width: 60rem) 18rem, (min-width: 40rem) 14rem, 100vw" decor />
              <span className="absolute bottom-0 left-0 flex h-16 w-24 items-center bg-white pl-4 text-encre [clip-path:polygon(0_0,68%_0,100%_50%,68%_100%,0_100%)]">
                <EmblemeAide slug={a.slug} className="size-10" />
              </span>
            </div>
            <div>
              <h3 className="titre-3 text-2xl">{t(a.situation)}</h3>
              <Link href={`/v2/aides/${a.slug}`} className="lien mt-2 inline-block after:absolute after:inset-0">{t(a.nom)}</Link>
            </div>
            <p className="font-titre text-2xl font-semibold sm:max-lg:col-start-2 lg:text-right">{t(a.montant)}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-[70ch] text-base text-gris">
        Montants maximums du barème 2026, vérifiés le {VERIFIE_LE}. Ils dépendent des travaux et, pour un logement, de vos revenus.
      </p>
    </>
  );
}
