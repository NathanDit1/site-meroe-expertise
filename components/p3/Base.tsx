import Link from "next/link";
import type { ReactNode } from "react";
import { FRANCE_RENOV_TEL, SITE } from "@/lib/site";
import { t } from "@/lib/typo";
import { Photo } from "../Photo";
import { Coupe } from "./Coupe";

export function Bouton({ href, children, second = false }: { href: string; children: ReactNode; second?: boolean }) {
  const style = second
    ? "border-encre text-encre hover:bg-encre hover:text-white"
    : "border-accent bg-accent text-white hover:border-accent-fonce hover:bg-accent-fonce";
  return (
    <Link href={href} className={`inline-flex min-h-12 items-center rounded-sm border-2 px-5 py-2 font-semibold transition-colors ${style}`}>
      {children}
    </Link>
  );
}

export function Section({ titre, intro, children, fond = false, id }: { titre: string; intro?: string; children: ReactNode; fond?: boolean; id?: string }) {
  return (
    <section id={id} className={`py-14 lg:py-20 ${fond ? "bg-voile" : ""}`}>
      <div className="cadre">
        <h2 className="titre-2 max-w-[24ch]">{t(titre)}</h2>
        {intro && <p className="mt-4 max-w-[60ch] text-gris">{t(intro)}</p>}
        <div className="mt-8 lg:mt-10">{children}</div>
      </div>
    </section>
  );
}

export function EnTetePage({ titre, intro, children, dessin }: { titre: string; intro: string; children?: ReactNode; dessin?: "maison" | "immeuble" }) {
  const texte = (
    <div className={dessin ? "pt-10 pb-6 lg:pt-16 lg:pb-24" : "cadre pt-10 pb-12 lg:pt-16 lg:pb-16"}>
      <h1 className="titre-1 max-w-[20ch]">{t(titre)}</h1>
      <p className="mt-5 max-w-[58ch] text-lg">{t(intro)}</p>
      {children && <div className="mt-7 flex flex-wrap items-center gap-4">{children}</div>}
    </div>
  );
  if (!dessin) return texte;
  return (
    <div className="overflow-hidden">
      <div className="cadre grid lg:grid-cols-[1.15fr_1fr] lg:items-end">
        {texte}
        <Coupe type={dessin} className="block h-auto w-full overflow-visible" />
      </div>
    </div>
  );
}

export function EncartFranceRenov() {
  return (
    <aside aria-label="Service public France Rénov'" className="border-t-2 border-encre bg-white">
      <div className="cadre flex flex-col gap-3 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <p className="max-w-[62ch]">
          <strong>France Rénov&apos; est le service public de la rénovation de l&apos;habitat.</strong> Ses conseillers vous
          renseignent gratuitement. {SITE.nom} est une structure privée, distincte de ce service.
        </p>
        <p className="flex flex-wrap gap-x-6 gap-y-1">
          <a className="lien inline-flex min-h-11 items-center" href={SITE.liens.franceRenov}>
            france-renov.gouv.fr
          </a>
          <a className="lien inline-flex min-h-11 items-center whitespace-nowrap" href={FRANCE_RENOV_TEL.lien}>
            {FRANCE_RENOV_TEL.affiche}
          </a>
        </p>
      </div>
    </aside>
  );
}

export function AppelContact({ profil }: { profil?: "copropriete" }) {
  return (
    <section className="sombre bg-encre lg:relative">
      <div className="relative h-56 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[42%]">
        <Photo nom={profil ? "tour" : "pavillon"} sizes="(min-width: 60rem) 42vw, 100vw" decor />
      </div>
      <div className="cadre flex flex-col items-start gap-6 py-12 lg:py-20">
        <div className="lg:max-w-[52%]">
          <h2 className="titre-2 max-w-[22ch]">
            {profil ? "Parlez-nous de votre immeuble" : "Parlez-nous de votre logement"}
          </h2>
          <p className="mt-4 max-w-[52ch]">
            {profil
              ? "Le nombre de lots, les études déjà faites et la date de votre prochaine assemblée suffisent pour commencer."
              : "La commune, la classe du logement si vous la connaissez et votre projet suffisent pour commencer."}
          </p>
        </div>
        <Link
          href={profil ? `/v3/contact?profil=${profil}` : "/v3/contact"}
          className="inline-flex min-h-12 shrink-0 items-center rounded-sm bg-white px-5 py-2 font-semibold text-encre hover:bg-jaune"
        >
          {profil ? "Décrire mon immeuble" : "Décrire mon logement"}
        </Link>
      </div>
    </section>
  );
}
