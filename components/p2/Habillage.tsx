import Link from "next/link";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import type { ReactNode } from "react";
import { AIDES } from "@/lib/aides";
import { FRANCE_RENOV_TEL, MENU, SITE } from "@/lib/site";
import { AConfirmer } from "../Commun";
import { Entete, Marque } from "./Entete";

const titre = Source_Serif_4({ variable: "--police-titre", subsets: ["latin"], axes: ["opsz"] });
const texte = Source_Sans_3({ variable: "--police-texte", subsets: ["latin"] });

function Pied() {
  const lien = "inline-flex min-h-11 items-center underline-offset-4 hover:underline lg:min-h-9";
  return (
    <footer className="sombre bg-encre text-base">
      <div className="cadre grid gap-10 pt-14 pb-24 lg:grid-cols-[1.5fr_1fr_1.3fr]">
        <div className="max-w-[24rem]">
          <Marque />
          <ul className="mt-6 space-y-2">
            <li>{SITE.telephone ? <a href={SITE.telephone.lien}>{SITE.telephone.affiche}</a> : <AConfirmer>téléphone</AConfirmer>}</li>
            <li>{SITE.email ? <a href={`mailto:${SITE.email}`}>{SITE.email}</a> : <AConfirmer>adresse e-mail</AConfirmer>}</li>
          </ul>
          <div className="mt-8 border-t border-white/30 pt-6">
            <p>
              <strong>France Rénov&apos; est le service public de la rénovation de l&apos;habitat.</strong> Ses conseillers vous
              renseignent gratuitement. {SITE.nom} est une structure privée, distincte de ce service.
            </p>
            <p className="mt-2 flex flex-wrap gap-x-6">
              <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={SITE.liens.franceRenov}>france-renov.gouv.fr</a>
              <a className="inline-flex min-h-11 items-center whitespace-nowrap underline underline-offset-4" href={FRANCE_RENOV_TEL.lien}>{FRANCE_RENOV_TEL.affiche}</a>
            </p>
          </div>
        </div>
        <ul>
          {MENU.map((m) => (
            <li key={m.href}><Link className={lien} href={`/v2${m.href}`}>{m.label}</Link></li>
          ))}
        </ul>
        <ul>
          {AIDES.map((a) => (
            <li key={a.slug}><Link className={lien} href={`/v2/aides/${a.slug}`}>{a.nom}</Link></li>
          ))}
          <li><Link className={lien} href="/v2/mentions-legales">Mentions légales et données personnelles</Link></li>
        </ul>
      </div>
    </footer>
  );
}

export function Habillage({ children }: { children: ReactNode }) {
  return (
    <div data-proposition="2" className={`${titre.variable} ${texte.variable} relative flex min-h-dvh flex-col`}>
      <Entete />
      <main id="contenu" className="flex-1">{children}</main>
      <Pied />
    </div>
  );
}
