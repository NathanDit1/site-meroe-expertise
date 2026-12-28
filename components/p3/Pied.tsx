import Link from "next/link";
import { MENU, SITE } from "@/lib/site";
import { AConfirmer } from "@/components/Commun";
import { LogosPied } from "@/components/LogosPied";
import { Marque } from "./Entete";

export function Pied() {
  const lien = "inline-flex min-h-11 items-center hover:underline underline-offset-4 lg:min-h-9";
  return (
    <footer className="bg-voile">
      <div className="cadre grid gap-10 pt-12 pb-10 text-base lg:grid-cols-[1fr_1fr]">
        <div>
          <Marque />
          <p className="mt-4 max-w-[34ch] text-gris">
            Dossiers d&apos;aides et suivi de travaux pour les propriétaires et les copropriétés, en <span className="whitespace-nowrap">{SITE.zone}</span>.
          </p>
          <ul className="mt-4 space-y-2">
            <li>{SITE.telephone ? <a href={SITE.telephone.lien}>{SITE.telephone.affiche}</a> : <AConfirmer>téléphone</AConfirmer>}</li>
            <li>{SITE.email ? <a href={`mailto:${SITE.email}`}>{SITE.email}</a> : <AConfirmer>adresse e-mail</AConfirmer>}</li>
          </ul>
        </div>
        <ul className="sm:columns-2 sm:gap-x-10">
          {MENU.map((m) => (
            <li key={m.href}>
              <Link className={lien} href={`/v3${m.href}`}>{m.label}</Link>
            </li>
          ))}
          <li>
            <Link className={lien} href="/v3/mentions-legales">Mentions légales et données personnelles</Link>
          </li>
        </ul>
      </div>
      <div className="cadre pb-24 text-base">
        <LogosPied
          lienAide={(slug) => `/v3/aides/${slug}`}
          aide={{ cadre: "bg-encre p-2 text-white", embleme: "size-10", ajout: "stroke-current" }}
          titre={{ cadre: "border border-encre bg-white p-2", embleme: "size-10" }}
        />
      </div>
    </footer>
  );
}
