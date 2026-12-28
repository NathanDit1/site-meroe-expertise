import Link from "next/link";
import { AIDES } from "@/lib/aides";
import { MENU, SITE } from "@/lib/site";
import { AConfirmer } from "@/components/Commun";
import { Marque } from "./Entete";

export function Pied() {
  const lien = "inline-flex min-h-11 items-center hover:underline underline-offset-4 lg:min-h-9";
  return (
    <footer className="bg-voile">
      <div className="cadre grid gap-10 pt-12 pb-24 text-base lg:grid-cols-[1.4fr_1fr_1.4fr]">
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
        <ul>
          {MENU.map((m) => (
            <li key={m.href}>
              <Link className={lien} href={m.href}>{m.label}</Link>
            </li>
          ))}
        </ul>
        <ul>
          {AIDES.map((a) => (
            <li key={a.slug}>
              <Link className={lien} href={`/aides/${a.slug}`}>{a.nom}</Link>
            </li>
          ))}
          <li>
            <Link className={lien} href="/mentions-legales">Mentions légales et données personnelles</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
