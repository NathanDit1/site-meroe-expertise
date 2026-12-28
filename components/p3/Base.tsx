import Link from "next/link";
import type { ReactNode } from "react";
import type { NomPhoto } from "@/lib/photos";
import { t } from "@/lib/typo";
import { Photo } from "../Photo";

export function Bouton({ href, children, clair = false }: { href: string; children: ReactNode; clair?: boolean }) {
  return (
    <Link href={href} className={`inline-flex min-h-14 items-center rounded-sm px-7 font-semibold transition-colors ${clair ? "bg-white text-encre hover:bg-voile" : "bg-grenat text-white hover:bg-accent"}`}>
      {children}
    </Link>
  );
}

/** Ouverture des pages intérieures : le titre d'abord, au calme, puis la photo. */
export function Ouverture({ titre, intro, photo, cadrage, children }: { titre: string; intro: string; photo?: NomPhoto; cadrage?: string; children?: ReactNode }) {
  return (
    <>
      <div className="cadre grid gap-x-20 gap-y-7 pt-12 pb-14 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:pt-20 lg:pb-20">
        <h1 className="max-w-[17ch] text-[clamp(2.4rem,1.4rem+4vw,4.75rem)] leading-[1.05]">{t(titre)}</h1>
        <div>
          <p className="max-w-[44ch] text-lg text-gris">{t(intro)}</p>
          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
      {photo && (
        <div className="relative h-72 sm:h-96 lg:h-[36rem]">
          <Photo nom={photo} sizes="100vw" prioritaire className={cadrage} />
        </div>
      )}
    </>
  );
}

export function Section({ titre, intro, children, fond = false, id }: { titre: string; intro?: string; children: ReactNode; fond?: boolean; id?: string }) {
  return (
    <section id={id} className={`py-20 lg:py-32 ${fond ? "bg-voile" : ""}`}>
      <div className="cadre">
        <h2 className="max-w-[20ch] text-[clamp(2rem,1.4rem+2.3vw,3.25rem)]">{t(titre)}</h2>
        {intro && <p className="mt-5 max-w-[56ch] text-lg text-gris">{t(intro)}</p>}
        <div className="mt-12 lg:mt-16">{children}</div>
      </div>
    </section>
  );
}

/** Les calculateurs communs, avec un cadre plus fin. */
export function Calcul({ children }: { children: ReactNode }) {
  return <div className="[&_.border-encre]:border-trait [&>div]:border">{children}</div>;
}

export function AppelContact({ copro = false }: { copro?: boolean }) {
  return (
    <section className="bg-grenat lg:grid lg:grid-cols-[5fr_7fr]">
      <div className="sombre flex flex-col items-start justify-center px-5 py-16 sm:px-10 lg:py-32 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        <h2 className="max-w-[14ch] text-[clamp(2rem,1.4rem+2.3vw,3.25rem)]">{copro ? "Parlons de votre immeuble" : "Parlons de votre projet"}</h2>
        <p className="mt-5 mb-9 max-w-[38ch] text-lg">
          {copro
            ? "Le nombre de lots, les études déjà faites et la date de l'assemblée suffisent pour commencer."
            : "La commune, la classe du logement et vos envies suffisent pour commencer."}
        </p>
        <Bouton clair href={copro ? "/v3/contact?profil=copropriete" : "/v3/contact"}>{copro ? "Décrire mon immeuble" : "Décrire mon logement"}</Bouton>
      </div>
      <div className="relative h-80 sm:h-[28rem] lg:h-auto">
        <Photo nom={copro ? "facade" : "piece"} sizes="(min-width: 60rem) 58vw, 100vw" decor />
      </div>
    </section>
  );
}
