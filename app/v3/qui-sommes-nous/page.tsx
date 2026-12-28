import { AConfirmer } from "@/components/Commun";
import { AppelContact, EnTetePage, Section } from "@/components/p3/Base";
import { Certifications } from "@/components/p3/Certifications";
import { Equipe } from "@/components/p3/Equipe";
import { Photo } from "@/components/Photo";
import { SITE } from "@/lib/site";
import { METAS } from "@/lib/metas";

export const metadata = METAS.quiSommesNous;

export default function QuiSommesNous() {
  return (
    <>
      <EnTetePage titre="Un architecte et des spécialistes de l'énergie" intro="Meroé Expertise réunit les métiers nécessaires à une rénovation aidée. Vous avez un seul contact, et vous savez toujours qui réalise quoi." />
      <div className="relative h-60 border-y-2 border-encre lg:h-96">
        <Photo nom="plans" sizes="100vw" />
      </div>
      <Section fond titre="Qui signe, qui réalise">
        <Equipe />
        {SITE.numeroAgrement && <p className="mt-6">Agrément Mon Accompagnateur Rénov&apos; n° {SITE.numeroAgrement}</p>}
      </Section>
      <Section titre="Agréments et certifications de l'équipe" intro="Chacun est au nom du professionnel qui fait le travail.">
        <Certifications />
      </Section>
      <Section fond titre="Ce que nous ne faisons pas">
        <ul className="max-w-[60ch] list-disc space-y-3 pl-5">
          <li>Nous ne réalisons pas les travaux : la loi l&apos;interdit à un accompagnateur agréé.</li>
          <li>Nous ne promettons pas une aide : l&apos;Anah décide seule.</li>
          <li>Nous ne démarchons pas par téléphone : c&apos;est interdit pour la rénovation énergétique.</li>
        </ul>
      </Section>
      {!SITE.enLigne && (
        <Section titre="L'équipe">
          <p className="flex flex-col items-start gap-3">
            <AConfirmer>portraits, noms et parcours</AConfirmer>
            <AConfirmer>deux ou trois chantiers à montrer, avec l&apos;accord des clients</AConfirmer>
          </p>
        </Section>
      )}
      <AppelContact />
    </>
  );
}
