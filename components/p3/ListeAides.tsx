import Link from "next/link";
import { AIDES } from "@/lib/aides";
import { VERIFIE_LE } from "@/lib/bareme";
import { t } from "@/lib/typo";
import { EmblemeAide } from "../EmblemeAide";

export function ListeAides() {
  return (
    <>
      <ul className="border-t-2 border-encre">
        {AIDES.map((a) => (
          <li key={a.slug} className="relative grid grid-cols-[3.5rem_1fr] items-center gap-x-5 gap-y-1 border-b border-gris/40 py-5 hover:bg-white lg:grid-cols-[3.5rem_1.5fr_1.4fr_1fr] lg:gap-x-8 lg:px-4">
            <span className="self-start bg-encre p-2 text-white max-lg:row-span-3 lg:self-center">
              <EmblemeAide slug={a.slug} className="size-10" ajout="stroke-current" />
            </span>
            <h3 className="titre-3">{t(a.situation)}</h3>
            <Link href={`/v3/aides/${a.slug}`} className="lien after:absolute after:inset-0">{t(a.nom)}</Link>
            <p className="font-semibold lg:text-right">{t(a.montant)}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-base text-gris">
        Montants maximums du barème 2026, vérifiés le {VERIFIE_LE}. Ils dépendent des travaux et, pour un logement, de vos revenus.
      </p>
    </>
  );
}
