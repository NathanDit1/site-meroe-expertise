import { AConfirmer, Questions, Sources } from "@/components/Commun";
import { EstimateurCopro } from "@/components/Estimateurs";
import { AppelContact, Bouton, Calcul, Ouverture, Section } from "@/components/p2/Base";
import { Parcours } from "@/components/p2/Parcours";
import { trouverAide } from "@/lib/aides";
import { ETAPES_COPRO } from "@/lib/etapes";
import { METAS } from "@/lib/metas";
import { SITE } from "@/lib/site";
import { ETUDES, QUESTIONS_COPRO } from "@/lib/textes";
import { t } from "@/lib/typo";

export const metadata = METAS.coproprietes;

export default function Coproprietes() {
  const aide = trouverAide("copropriete")!;
  return (
    <>
      <Ouverture photo="facade" cadrage="object-[50%_70%]" titre="Un projet que l'assemblée peut voter" intro="On fait les études, on chiffre les travaux et on prépare le vote. Chaque copropriétaire sait ce qu'il aura à payer avant de lever la main.">
        <Bouton href="#immeuble">Vérifier mon immeuble</Bouton>
      </Ouverture>
      <Section titre="Du conseil syndical au versement" intro="Pour chacune, vous savez qui s'en occupe.">
        <Parcours etapes={ETAPES_COPRO} />
      </Section>
      <Section fond id="immeuble" titre="Quelles études, et quelle aide ?" intro="L'année de construction et le nombre de logements suffisent.">
        <Calcul><EstimateurCopro base="/v2" /></Calcul>
        <div className="mt-6">
          <Sources liste={[...aide.sources, ["ANIL, diagnostics de l'immeuble", "https://anil.org/parole-expert-logement/diagnostics-immeuble-dpe-collectif-dtg-pppt-obligatoires"]]} />
        </div>
      </Section>
      <Section id="etudes" titre="Les études, en clair">
        <div className="grid gap-x-20 gap-y-14 lg:grid-cols-2">
          {ETUDES.map((e) => (
            <div key={e.id}>
              <h3 className="text-3xl">{e.nom}</h3>
              <p className="mt-3">{t(e.contenu)}</p>
              <p className="mt-2 text-gris">{t(e.qui)}</p>
            </div>
          ))}
        </div>
        <p className="mt-14 max-w-[60ch]">
          Ces études sont réalisées par <a className="lien" href={SITE.liens.diaExpert}>DIA Expert</a>.{" "}
          <AConfirmer>qualification de DIA Expert pour l&apos;audit énergétique</AConfirmer>
        </p>
      </Section>
      <Section fond titre="Les questions posées en assemblée">
        <Questions liste={[...aide.questions, ...QUESTIONS_COPRO]} />
      </Section>
      <AppelContact copro />
    </>
  );
}
