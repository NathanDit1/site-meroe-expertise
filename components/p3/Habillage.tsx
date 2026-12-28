import Link from "next/link";
import { Hanken_Grotesk, Marcellus } from "next/font/google";
import type { ReactNode } from "react";
import { FRANCE_RENOV_TEL, MENU_V3, SITE } from "@/lib/site";
import { AConfirmer } from "../Commun";
import { LogosPied } from "../LogosPied";
import { Entete, Marque } from "./Entete";

const titre = Marcellus({ variable: "--police-titre", subsets: ["latin"], weight: "400" });
const texte = Hanken_Grotesk({ variable: "--police-texte", subsets: ["latin"] });

/** Le sceau des certifications, en petit : un rond et son filet intérieur. */
const SCEAU = "grid size-16 place-items-center rounded-full outline-1 -outline-offset-4";

function Pied() {
  const lien = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";
  return (
    <footer className="text-base">
      <div className="cadre grid gap-12 pt-16 pb-14 lg:grid-cols-[1.2fr_1fr_1.4fr] lg:gap-20">
        <div>
          <Marque />
          <ul className="mt-7 space-y-2.5">
            <li>{SITE.telephone ? <a href={SITE.telephone.lien}>{SITE.telephone.affiche}</a> : <AConfirmer>téléphone</AConfirmer>}</li>
            <li>{SITE.email ? <a href={`mailto:${SITE.email}`}>{SITE.email}</a> : <AConfirmer>adresse e-mail</AConfirmer>}</li>
          </ul>
        </div>
        <ul>
          {MENU_V3.map((m) => (
            <li key={m.href}><Link className={lien} href={m.href}>{m.label}</Link></li>
          ))}
          <li><Link className={lien} href="/v3/mentions-legales">Mentions légales</Link></li>
        </ul>
        <div className="max-w-[26rem]">
          <p>
            <strong>France Rénov&apos; est le service public de la rénovation de l&apos;habitat.</strong> Ses conseillers vous
            renseignent gratuitement. {SITE.nom} est une structure privée, distincte de ce service.
          </p>
          <p className="mt-2 flex flex-wrap gap-x-7">
            <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={SITE.liens.franceRenov}>france-renov.gouv.fr</a>
            <a className="inline-flex min-h-11 items-center whitespace-nowrap underline underline-offset-4" href={FRANCE_RENOV_TEL.lien}>{FRANCE_RENOV_TEL.affiche}</a>
          </p>
        </div>
      </div>
      <div className="cadre pb-28">
        <LogosPied
          epaisseur={1.6}
          lienAide={() => "/v3#aides"}
          aide={{ cadre: `${SCEAU} bg-grenat text-white outline-white/50`, embleme: "size-9", ajout: "stroke-current" }}
          titre={{ cadre: `${SCEAU} border border-grenat text-grenat outline-grenat/40`, embleme: "size-8" }}
        />
      </div>
    </footer>
  );
}

export function Habillage({ children }: { children: ReactNode }) {
  return (
    <div data-proposition="3" className={`${titre.variable} ${texte.variable} flex min-h-dvh flex-col`}>
      <Entete />
      <main id="contenu" className="flex-1">{children}</main>
      <Pied />
    </div>
  );
}
