import { AConfirmer } from "@/components/Commun";
import { AppelContact, Ouverture } from "@/components/p2/Base";
import { SITE } from "@/lib/site";
import { ETUDES } from "@/lib/textes";
import { t } from "@/lib/typo";
import { METAS } from "@/lib/metas";

export const metadata = METAS.etudes;

export default function Etudes() {
  return (
    <>
      <Ouverture photo="fenetre" titre="Savoir par où la chaleur s'en va" intro="Quatre études reviennent souvent. Vous n'avez pas besoin de toutes : cela dépend de votre logement ou de votre immeuble." />
      <div className="cadre py-16 lg:py-24">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
          {ETUDES.map((e) => (
            <section key={e.id} id={e.id}>
              <p className="text-lg text-gris">{t(e.question)}</p>
              <h2 className="titre-2 mt-1">{e.nom}</h2>
              <p className="mt-4">{t(e.contenu)}</p>
              <p className="mt-3 font-semibold">{t(e.qui)}</p>
            </section>
          ))}
        </div>
        <p className="mt-14 max-w-[60ch] border-t border-trait pt-6">
          Ces études sont réalisées par <a className="lien" href={SITE.liens.diaExpert}>DIA Expert</a>.{" "}
          <AConfirmer>qualification de DIA Expert pour l&apos;audit énergétique</AConfirmer>
        </p>
      </div>
      <AppelContact copro />
    </>
  );
}
