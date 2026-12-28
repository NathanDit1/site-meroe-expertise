import { Questions, Sources } from "@/components/Commun";
import { EstimateurAmpleur } from "@/components/Estimateurs";
import { AppelContact, Bouton, Calcul, Ouverture, Section } from "@/components/p2/Base";
import { trouverAide } from "@/lib/aides";
import { METAS } from "@/lib/metas";
import { QUESTIONS_ACCUEIL } from "@/lib/textes";
import { t } from "@/lib/typo";

export const metadata = METAS.particuliers;

export default function Particuliers() {
  const aide = trouverAide("renovation-ampleur")!;
  return (
    <>
      <Ouverture photo="porte" cadrage="object-[50%_60%]" titre="Garder le charme, perdre le froid" intro="Si votre logement est classé E, F ou G, l'État peut payer une grande partie des travaux. On vérifie que c'est possible chez vous, puis on s'occupe du dossier.">
        <Bouton href="#estimer">Calculer mon aide</Bouton>
      </Ouverture>
      <Section id="estimer" titre="Combien l'État paierait chez vous" intro="Cinq questions, sans laisser vos coordonnées.">
        <Calcul><EstimateurAmpleur base="/v2" /></Calcul>
        <div className="mt-6"><Sources liste={aide.sources} /></div>
      </Section>
      <Section fond titre="Les conditions à remplir">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {([["Il les faut toutes", aide.pour], ["Ce qui bloque", aide.pasPour]] as const).map(([titre, points]) => (
            <div key={titre}>
              <h3 className="text-2xl">{titre}</h3>
              <ul className="mt-5 list-disc space-y-3 pl-5 marker:text-accent">
                {points.map((p) => <li key={p}>{t(p)}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <Section titre="Vos questions">
        <Questions liste={QUESTIONS_ACCUEIL} />
      </Section>
      <AppelContact />
    </>
  );
}
