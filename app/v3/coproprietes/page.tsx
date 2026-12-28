import Link from "next/link";
import { Questions, Sources } from "@/components/Commun";
import { AppelContact, Bouton, EnTetePage, Section } from "@/components/p3/Base";
import { EstimateurCopro } from "@/components/Estimateurs";
import { Fil } from "@/components/p3/Fil";
import { trouverAide } from "@/lib/aides";
import { ETAPES_COPRO } from "@/lib/etapes";
import { QUESTIONS_COPRO } from "@/lib/textes";
import { METAS } from "@/lib/metas";

export const metadata = METAS.coproprietes;

export default function Coproprietes() {
  const aide = trouverAide("copropriete")!;
  return (
    <>
      <EnTetePage dessin="immeuble" titre="Préparer la rénovation de votre immeuble" intro="On fait les études, on chiffre le projet et on prépare le vote. Chaque copropriétaire sait ce qu'il aura à payer avant de lever la main.">
        <Bouton href="#immeuble">Vérifier mon immeuble</Bouton>
        <Bouton second href="/v3/contact?profil=copropriete">Décrire mon immeuble</Bouton>
      </EnTetePage>
      <Section fond id="immeuble" titre="Quelles études, et quelle aide ?" intro="Deux informations suffisent pour savoir ce que la loi demande à votre immeuble.">
        <EstimateurCopro base="/v3" />
        <div className="mt-6">
          <Sources liste={[...aide.sources, ["ANIL, diagnostics de l'immeuble", "https://anil.org/parole-expert-logement/diagnostics-immeuble-dpe-collectif-dtg-pppt-obligatoires"]]} />
        </div>
      </Section>
      <Section id="parcours" titre="Du premier échange au versement" intro="Suivez le fil rouge : il passe chez celui qui a la main.">
        <Fil etapes={ETAPES_COPRO} />
      </Section>
      <Section fond titre="Ce que l'assemblée générale demande toujours">
        <Questions
          liste={[
            ...aide.questions,
            ...QUESTIONS_COPRO,
          ]}
        />
        <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <Link className="lien inline-block py-2" href="/v3/aides/copropriete">Lire toutes les règles de cette aide</Link>
          <Link className="lien inline-block py-2" href="/v3/etudes">Comprendre les études de l&apos;immeuble</Link>
        </p>
      </Section>
      <AppelContact profil="copropriete" />
    </>
  );
}
