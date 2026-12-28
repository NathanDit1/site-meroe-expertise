import Link from "next/link";
import { AIDES } from "@/lib/aides";
import { VERIFIE_LE } from "@/lib/bareme";
import { t } from "@/lib/typo";

export function ListeAides() {
  return (
    <>
      <ul className="border-t-2 border-encre">
        {AIDES.map((a) => (
          <li key={a.slug} className="relative grid gap-x-8 gap-y-1 border-b border-gris/40 py-5 hover:bg-white lg:grid-cols-[1.5fr_1.4fr_1fr] lg:items-baseline lg:px-4">
            <h3 className="titre-3">{t(a.situation)}</h3>
            <Link href={`/aides/${a.slug}`} className="lien after:absolute after:inset-0">{t(a.nom)}</Link>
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
