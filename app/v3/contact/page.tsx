import { Suspense } from "react";
import { AConfirmer } from "@/components/Commun";
import { Formulaire, FormulaireSelonLien } from "@/components/Formulaire";
import { SITE } from "@/lib/site";
import { METAS } from "@/lib/metas";

export const metadata = METAS.contact;

export default function Contact() {
  return (
    <div className="cadre grid gap-10 pt-10 pb-16 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:pt-16 lg:pb-24">
      <div>
        <h1 className="titre-1">Décrivez votre projet</h1>
        <p className="mt-5 text-lg">On regarde si une aide est possible, puis on vous dit comment avancer.</p>
        <h2 className="titre-3 mt-8">Gardez sous la main, si vous les avez</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Votre dernier DPE ou audit</li>
          <li>Les devis reçus, sans les signer</li>
          <li>Pour une copropriété, le dernier procès-verbal d&apos;assemblée</li>
        </ul>
        <p className="mt-8">
          {SITE.telephone ? <a className="lien" href={SITE.telephone.lien}>{SITE.telephone.affiche}</a> : <AConfirmer>téléphone et horaires</AConfirmer>}
        </p>
      </div>
      <Suspense fallback={<Formulaire initial="particulier" base="/v3" />}>
        <FormulaireSelonLien base="/v3" />
      </Suspense>
    </div>
  );
}
