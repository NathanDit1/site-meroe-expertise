import { AConfirmer } from "@/components/Commun";
import { AppelContact, Liste, Ouverture, Section } from "@/components/p1/Base";
import { Certifications } from "@/components/p1/Certifications";
import { Equipe } from "@/components/Equipe";
import { SITE } from "@/lib/site";
import { METAS } from "@/lib/metas";

export const metadata = METAS.quiSommesNous;

export default function QuiSommesNous() {
  return (
    <>
      <Ouverture photo="plans" titre="Un architecte et des spécialistes de l'énergie" intro="Meroé Expertise réunit les métiers nécessaires à une rénovation aidée. Vous avez un seul contact, et vous savez toujours qui réalise quoi." />
      <Section titre="Qui fait quoi">
        <Equipe />
        {SITE.numeroAgrement && <p className="mt-10">Agrément Mon Accompagnateur Rénov&apos; n° {SITE.numeroAgrement}</p>}
      </Section>
      <Certifications />
      <Section fond titre="Nos limites, dites clairement">
        <Liste
          titre="Ce que nous ne faisons pas"
          points={[
            "Réaliser les travaux : la loi l'interdit à un accompagnateur agréé.",
            "Promettre une aide : l'Anah décide seule.",
            "Démarcher par téléphone : c'est interdit pour la rénovation énergétique.",
          ]}
        />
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
