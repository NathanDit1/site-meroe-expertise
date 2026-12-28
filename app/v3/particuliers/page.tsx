import Link from "next/link";
import { Sources } from "@/components/Commun";
import { AppelContact, Bouton, EnTetePage, Section } from "@/components/p3/Base";
import { EstimateurAmpleur } from "@/components/Estimateurs";
import { Fil } from "@/components/p3/Fil";
import { trouverAide } from "@/lib/aides";
import { ETAPES_LOGEMENT } from "@/lib/etapes";
import { t } from "@/lib/typo";
import { METAS } from "@/lib/metas";

export const metadata = METAS.particuliers;

export default function Particuliers() {
  const aide = trouverAide("renovation-ampleur")!;
  return (
    <>
      <EnTetePage dessin="maison" titre="Rénover votre maison ou votre appartement" intro="Si votre logement est classé E, F ou G, l'État peut payer une grande partie des travaux. On vérifie que c'est possible chez vous, puis on s'occupe du dossier.">
        <Bouton href="#estimer">Estimer mon aide</Bouton>
        <Bouton second href="/v3/contact">Décrire mon logement</Bouton>
      </EnTetePage>
      <Section fond id="estimer" titre="Calculer votre aide" intro="Cinq questions, sans laisser vos coordonnées.">
        <EstimateurAmpleur base="/v3" />
        <div className="mt-6"><Sources liste={aide.sources} /></div>
      </Section>
      <Section titre="Avez-vous droit à cette aide ?">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="titre-3">Oui, si tout ceci est vrai</h3>
            <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-encre">{aide.pour.map((p) => <li key={p}>{t(p)}</li>)}</ul>
          </div>
          <div>
            <h3 className="titre-3">Non, dans ces cas</h3>
            <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-encre">{aide.pasPour.map((p) => <li key={p}>{t(p)}</li>)}</ul>
          </div>
        </div>
        <p className="mt-8"><Link className="lien inline-block py-2" href="/v3/aides/renovation-ampleur">Lire toutes les règles de cette aide</Link></p>
      </Section>
      <Section fond titre="Votre parcours, étape par étape">
        <Fil fond etapes={ETAPES_LOGEMENT} />
      </Section>
      <AppelContact />
    </>
  );
}
