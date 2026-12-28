import Link from "next/link";
import { Sources } from "@/components/Commun";
import { EstimateurAmpleur } from "@/components/Estimateurs";
import { AppelContact, Bouton, Liste, Ouverture, Section } from "@/components/p2/Base";
import { VousNous } from "@/components/p2/VousNous";
import { trouverAide } from "@/lib/aides";
import { METAS } from "@/lib/metas";

export const metadata = METAS.particuliers;

export default function Particuliers() {
  const aide = trouverAide("renovation-ampleur")!;
  return (
    <>
      <Ouverture photo="pavillon" cadrage="object-[50%_35%]" titre="Une maison plus chaude, une facture plus légère" intro="Si votre logement est classé E, F ou G, l'État peut payer une grande partie des travaux. On vérifie que c'est possible chez vous, puis on s'occupe du dossier.">
        <Bouton clair href="#estimer">Calculer mon aide</Bouton>
      </Ouverture>
      <Section fond id="estimer" titre="Combien l'État paierait chez vous" intro="Cinq questions, sans laisser vos coordonnées.">
        <EstimateurAmpleur base="/v2" />
        <div className="mt-6"><Sources liste={aide.sources} /></div>
      </Section>
      <Section titre="Votre logement remplit-il les conditions ?">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Liste titre="Il les faut toutes" points={aide.pour} />
          <Liste titre="Ce qui bloque" points={aide.pasPour} />
        </div>
        <p className="mt-8"><Link className="lien inline-block py-2" href="/v2/aides/renovation-ampleur">Lire toutes les règles de cette aide</Link></p>
      </Section>
      <Section fond titre="Votre part, et la nôtre">
        <VousNous />
      </Section>
      <AppelContact />
    </>
  );
}
