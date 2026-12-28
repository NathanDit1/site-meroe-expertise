import { Suspense } from "react";
import { AConfirmer } from "@/components/Commun";
import { Formulaire, FormulaireSelonLien } from "@/components/Formulaire";
import { Ouverture } from "@/components/p2/Base";
import { SITE } from "@/lib/site";
import { METAS } from "@/lib/metas";

export const metadata = METAS.contact;

export default function Contact() {
  return (
    <>
      <Ouverture photo="toits" cadrage="object-[60%_30%]" titre="Parlez-nous de votre projet" intro="On regarde si une aide est possible, puis on vous dit comment avancer." />
      <div className="cadre grid gap-12 py-16 lg:grid-cols-[1.6fr_1fr] lg:gap-20 lg:py-24">
        <Suspense fallback={<Formulaire initial="particulier" base="/v2" />}>
          <FormulaireSelonLien base="/v2" />
        </Suspense>
        <div className="lg:order-last">
          <h2 className="titre-3 text-2xl">À garder sous la main</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-accent">
            <li>Votre dernier DPE ou audit</li>
            <li>Les devis reçus, sans les signer</li>
            <li>Pour une copropriété, le dernier procès-verbal d&apos;assemblée</li>
          </ul>
          <p className="mt-8">
            {SITE.telephone ? <a className="lien" href={SITE.telephone.lien}>{SITE.telephone.affiche}</a> : <AConfirmer>téléphone et horaires</AConfirmer>}
          </p>
        </div>
      </div>
    </>
  );
}
