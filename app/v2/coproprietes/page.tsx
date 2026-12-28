import Link from "next/link";
import { Questions, Sources } from "@/components/Commun";
import { EstimateurCopro } from "@/components/Estimateurs";
import { AppelContact, Bouton, Ouverture, Section } from "@/components/p2/Base";
import { trouverAide } from "@/lib/aides";
import { ETAPES_COPRO, type Etape } from "@/lib/etapes";
import { QUESTIONS_COPRO } from "@/lib/textes";
import { t } from "@/lib/typo";
import { METAS } from "@/lib/metas";

export const metadata = METAS.coproprietes;

/** Tout se joue à l'assemblée : le parcours s'organise autour d'elle. */
const vote = ETAPES_COPRO.findIndex((e) => e.titre.includes("vote"));

function Etapes({ titre, liste }: { titre: string; liste: Etape[] }) {
  return (
    <div className="py-2 lg:py-10">
      <h3 className="titre-3 text-2xl">{titre}</h3>
      <ol className="mt-5 space-y-5">
        {liste.map((e) => (
          <li key={e.titre}>
            <p className="font-semibold">{t(e.titre)}</p>
            <p className="mt-0.5 text-gris">{t(e.texte)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Coproprietes() {
  const aide = trouverAide("copropriete")!;
  const ag = ETAPES_COPRO[vote];
  return (
    <>
      <Ouverture photo="tour" cadrage="object-[50%_40%]" titre="Arriver à l'assemblée avec un projet clair" intro="On fait les études, on chiffre les travaux et on prépare le vote. Chaque copropriétaire sait ce qu'il aura à payer avant de lever la main.">
        <Bouton clair href="#immeuble">Vérifier mon immeuble</Bouton>
      </Ouverture>
      <Section id="parcours" titre="Tout se prépare avant le vote">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr_1fr] lg:gap-10">
          <Etapes titre="Avant l'assemblée" liste={ETAPES_COPRO.slice(0, vote)} />
          <div className="sombre -mx-5 flex flex-col justify-center bg-encre px-5 py-10 sm:mx-0 sm:rounded-2xl sm:px-8">
            <h3 className="titre-2">{t(ag.titre)}</h3>
            <p className="mt-4 text-lg">{t(ag.texte)}</p>
          </div>
          <Etapes titre="Après le vote" liste={ETAPES_COPRO.slice(vote + 1)} />
        </div>
      </Section>
      <Section fond id="immeuble" titre="Quelles études, et quelle aide ?" intro="L'année de construction et le nombre de logements suffisent.">
        <EstimateurCopro base="/v2" />
        <div className="mt-6">
          <Sources liste={[...aide.sources, ["ANIL, diagnostics de l'immeuble", "https://anil.org/parole-expert-logement/diagnostics-immeuble-dpe-collectif-dtg-pppt-obligatoires"]]} />
        </div>
      </Section>
      <Section titre="Les questions posées en assemblée">
        <Questions liste={[...aide.questions, ...QUESTIONS_COPRO]} />
        <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <Link className="lien inline-block py-2" href="/v2/aides/copropriete">Lire toutes les règles de cette aide</Link>
          <Link className="lien inline-block py-2" href="/v2/etudes">Comprendre les études de l&apos;immeuble</Link>
        </p>
      </Section>
      <AppelContact copro />
    </>
  );
}
