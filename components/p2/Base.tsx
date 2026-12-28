import Link from "next/link";
import type { ReactNode } from "react";
import type { NomPhoto } from "@/lib/photos";
import { t } from "@/lib/typo";
import { Photo } from "../Photo";

export function Bouton({ href, children, clair = false }: { href: string; children: ReactNode; clair?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center rounded-full px-6 py-2 font-semibold transition-colors ${clair ? "bg-white text-encre hover:bg-voile" : "bg-accent text-white hover:bg-accent-fonce"}`}
    >
      {children}
    </Link>
  );
}

/** Ouverture de page : la photo occupe tout, le titre se lit sur sa partie assombrie. */
export function Ouverture({ photo, titre, intro, children, cadrage }: { photo: NomPhoto; titre: string; intro: string; children?: ReactNode; cadrage?: string }) {
  return (
    <div className="sombre relative isolate overflow-hidden bg-encre">
      <Photo nom={photo} sizes="100vw" decor prioritaire className={`-z-20 ${cadrage ?? ""}`} />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-encre from-15% via-encre/75 to-encre/45 lg:bg-linear-to-r lg:from-encre/95 lg:from-25% lg:via-encre/75 lg:via-50% lg:to-encre/5" />
      <div className="absolute inset-x-0 top-0 -z-10 h-36 bg-linear-to-b from-encre/80 to-transparent" />
      <div className="cadre flex min-h-[32rem] flex-col justify-end pt-32 pb-12 lg:min-h-[36rem] lg:pb-16">
        <h1 className="titre-1 max-w-[20ch] lg:max-w-[15ch]">{t(titre)}</h1>
        <p className="mt-5 max-w-[56ch] text-lg lg:max-w-[46ch]">{t(intro)}</p>
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
    </div>
  );
}

export function Section({ titre, intro, children, fond = false, id }: { titre: string; intro?: string; children: ReactNode; fond?: boolean; id?: string }) {
  return (
    <section id={id} className={`py-16 lg:py-24 ${fond ? "bg-voile" : ""}`}>
      <div className="cadre">
        <h2 className="titre-2 max-w-[26ch]">{t(titre)}</h2>
        {intro && <p className="mt-4 max-w-[60ch] text-gris">{t(intro)}</p>}
        <div className="mt-9 lg:mt-12">{children}</div>
      </div>
    </section>
  );
}

export function Liste({ titre, points }: { titre: string; points: string[] }) {
  return (
    <div>
      <h3 className="titre-3">{t(titre)}</h3>
      <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-accent">
        {points.map((p) => (
          <li key={p}>{t(p)}</li>
        ))}
      </ul>
    </div>
  );
}

export function AppelContact({ copro = false }: { copro?: boolean }) {
  return (
    <section className="bg-voile">
      <div className="cadre flex flex-col items-start gap-6 py-16 lg:items-center lg:py-24 lg:text-center">
        <h2 className="titre-1 max-w-[18ch]">{copro ? "Une assemblée générale à préparer ?" : "Vous hésitez encore ?"}</h2>
        <p className="max-w-[52ch] text-lg text-gris">
          {copro
            ? "Donnez-nous le nombre de lots, les études déjà faites et la date de l'assemblée. On vous dit par où commencer."
            : "Décrivez votre logement en deux minutes. On vous dit si une aide est possible, et par où commencer."}
        </p>
        <Bouton href={copro ? "/v2/contact?profil=copropriete" : "/v2/contact"}>{copro ? "Décrire mon immeuble" : "Décrire mon logement"}</Bouton>
      </div>
    </section>
  );
}
