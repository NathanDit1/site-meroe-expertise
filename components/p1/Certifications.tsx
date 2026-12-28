import { AConfirmer } from "@/components/Commun";
import { EmblemeCertification, LogoDia } from "@/components/Emblemes";
import { CERTIFICATIONS } from "@/lib/certifications";
import { t } from "@/lib/typo";

/** Chaque titre porte l'étiquette du DPE, la forme du logo de cette proposition. */
export function Certifications() {
  return (
    <section className="sombre bg-encre py-16 lg:py-24">
      <div className="cadre">
        <h2 className="titre-2 max-w-[26ch]">Agréments et certifications de l&apos;équipe</h2>
        <p className="mt-4 max-w-[60ch]">Chacun est au nom du professionnel qui fait le travail.</p>
        <ul className="mt-10 grid gap-x-12 gap-y-12 lg:mt-14 lg:grid-cols-2">
          {CERTIFICATIONS.map((c) => (
            <li key={c.id} className="grid gap-5 sm:grid-cols-[9rem_1fr] sm:gap-7">
              <span className="flex h-24 w-36 items-center bg-white pl-7 text-encre [clip-path:polygon(0_0,68%_0,100%_50%,68%_100%,0_100%)]">
                <EmblemeCertification id={c.id} className="size-14" />
              </span>
              <div>
                <h3 className="titre-3 text-2xl">{t(c.titre)}</h3>
                <p className="mt-1 font-semibold">{c.qui}</p>
                <p className="mt-2 max-w-[42ch]">{t(c.texte)}</p>
                {c.manque && <p className="mt-3 text-base"><AConfirmer>{c.manque}</AConfirmer></p>}
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex flex-wrap items-center gap-x-12 gap-y-4 border-t border-white/30 pt-8">
          <LogoDia clair className="-ml-2 w-32" />
          <p className="font-titre text-xl font-semibold">Meroé Architecture</p>
        </div>
      </div>
    </section>
  );
}
