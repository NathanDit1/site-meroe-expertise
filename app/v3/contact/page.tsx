import { Suspense } from "react";
import { AConfirmer } from "@/components/Commun";
import { Formulaire, FormulaireSelonLien } from "@/components/Formulaire";
import { Ouverture } from "@/components/p3/Base";
import { Photo } from "@/components/Photo";
import { METAS } from "@/lib/metas";
import { SITE } from "@/lib/site";

export const metadata = METAS.contact;

export default function Contact() {
  return (
    <>
      <Ouverture titre="Parlez-nous de votre projet" intro="On regarde si une aide est possible, puis on vous dit comment avancer." />
      <div className="cadre grid gap-14 pb-24 lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:pb-32">
        <Suspense fallback={<Formulaire initial="particulier" base="/v3" />}>
          <FormulaireSelonLien base="/v3" />
        </Suspense>
        <div>
          <div className="relative mb-10 hidden aspect-4/5 lg:block"><Photo nom="piece" sizes="30rem" decor className="object-[30%_50%]" /></div>
          <h2 className="text-2xl">À garder sous la main</h2>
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
