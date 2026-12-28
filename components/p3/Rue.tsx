"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Coupe, type Phase } from "./Coupe";

const PHASES: { id: Phase; label: string; legende: string }[] = [
  { id: "avant", label: "Avant", legende: "L'existant est en noir : murs nus, simple vitrage, vieille chaudière." },
  { id: "travaux", label: "Travaux", legende: "En jaune, ce qu'on enlève. En rouge, ce qu'on ajoute : isolant, fenêtres, ventilation, chauffage." },
  { id: "apres", label: "Après", legende: "Il reste le bâtiment d'origine et, en rouge, tout ce qui a été ajouté." },
];

const PORTES = [
  { type: "maison", href: "/v3/particuliers", titre: "Je suis propriétaire", texte: "D'une maison ou d'un appartement" },
  { type: "immeuble", href: "/v3/coproprietes", titre: "Je m'occupe d'une copropriété", texte: "Conseil syndical, syndic ou copropriétaire" },
] as const;

export function Rue({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("travaux");
  return (
    // Sur téléphone, les commandes du dessin passent après les deux entrées.
    <div className="flex flex-col">
      <div className="max-lg:contents lg:cadre lg:grid lg:grid-cols-2 lg:gap-12">
        <div className="max-lg:cadre">{children}</div>
        <fieldset className="max-lg:cadre max-lg:order-last max-lg:pt-6">
        <legend className="sr-only">Moment du projet montré sur le dessin</legend>
        <div className="flex">
          {PHASES.map((p) => (
            <label key={p.id} className="choix -ml-[1.5px] rounded-none first:ml-0 first:rounded-l-sm last:rounded-r-sm">
              <input type="radio" name="phase" className="sr-only" checked={phase === p.id} onChange={() => setPhase(p.id)} />
              {p.label}
            </label>
          ))}
        </div>
        <p aria-live="polite" className="mt-2 min-h-[4.8em] text-base text-gris sm:min-h-[3.2em]">
          {PHASES.find((p) => p.id === phase)?.legende}
        </p>
        </fieldset>
      </div>
      <div className="grid sm:grid-cols-2">
        {PORTES.map((p) => (
          <Link key={p.type} href={p.href} className="group block overflow-hidden outline-offset-[-6px]">
            <Coupe
              type={p.type}
              phase={phase}
              className="block h-auto w-full overflow-visible lg:h-[clamp(16rem,calc(100svh-28.5rem),29rem)]"
            />
            <span className="flex relative min-h-24 flex-col justify-center bg-encre px-5 py-4 text-white transition-colors group-hover:bg-accent lg:px-10 lg:group-first:pl-[max(2rem,calc((100vw-70rem)/2+2rem))]">
              <span className="font-titre text-xl font-semibold underline decoration-1 underline-offset-4 [font-stretch:112%]">{p.titre}</span>
              <span className="text-base">{p.texte}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
