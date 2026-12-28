import { AConfirmer } from "@/components/Commun";
import { AppelContact, EnTetePage } from "@/components/p1/Base";
import { SITE } from "@/lib/site";
import { ETUDES } from "@/lib/textes";
import { t } from "@/lib/typo";
import { METAS } from "@/lib/metas";

export const metadata = METAS.etudes;

export default function Etudes() {
  return (
    <>
      <EnTetePage titre="Les études, avant de décider des travaux" intro="Quatre études reviennent souvent. Vous n'avez pas besoin de toutes : cela dépend de votre logement ou de votre immeuble." />
      <div className="cadre pb-16 lg:pb-24">
        <div className="border-t-2 border-encre">
          {ETUDES.map((e) => (
            <section key={e.id} id={e.id} className="grid gap-x-12 gap-y-3 border-b border-trait py-8 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <h2 className="titre-2">{e.nom}</h2>
                <p className="mt-2 text-gris">{t(e.question)}</p>
              </div>
              <div className="space-y-3">
                <p>{t(e.contenu)}</p>
                <p className="font-semibold">{t(e.qui)}</p>
              </div>
            </section>
          ))}
        </div>
        <p className="mt-8 max-w-[60ch]">
          Ces études sont réalisées par <a className="lien" href={SITE.liens.diaExpert}>DIA Expert</a>.{" "}
          <AConfirmer>qualification de DIA Expert pour l&apos;audit énergétique</AConfirmer>
        </p>
      </div>
      <AppelContact profil="copropriete" />
    </>
  );
}
