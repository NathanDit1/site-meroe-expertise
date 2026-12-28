"use client";

import { useState } from "react";
import { CLASSES, type Lettre } from "@/lib/classes";
import { t } from "@/lib/typo";
import { Bouton } from "./Base";

export function Lettres() {
  const [lettre, setLettre] = useState<Lettre>("F");
  const c = CLASSES.find((x) => x.lettre === lettre)!;
  return (
    <>
      <fieldset>
        <legend className="mb-6 text-lg text-gris">Choisissez la lettre de votre diagnostic énergétique.</legend>
        <div className="grid grid-cols-7">
          {CLASSES.map((x) => (
            <label key={x.lettre} className="group flex cursor-pointer flex-col justify-end text-center font-titre text-[clamp(2.2rem,1rem+6vw,6.5rem)] leading-none text-[#87797e] transition-colors hover:text-encre has-checked:text-encre">
              <input type="radio" name="lettre" className="peer sr-only" checked={x.lettre === lettre} onChange={() => setLettre(x.lettre)} />
              <span className="mx-auto px-2 pt-2 pb-4 peer-focus-visible:outline-3 peer-focus-visible:outline-encre">{x.lettre}</span>
              <span className="flex h-4 items-end">
                <span style={{ backgroundColor: x.couleur }} className="h-1 w-full transition-[height] duration-200 group-has-checked:h-4" />
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <p aria-live="polite" className="max-w-[24ch] font-titre text-[clamp(1.6rem,1.3rem+1.1vw,2.25rem)] leading-tight">{t(c.resume)}</p>
        <div>
          <dl className="space-y-5">
            {[
              ["Aide pour une rénovation complète", c.aide],
              ["Lettre à viser après travaux", c.viser],
              ["Mise en location", c.location],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-x-8 sm:grid-cols-[1fr_1.2fr]">
                <dt className="text-gris">{t(k)}</dt>
                <dd className="font-semibold">{t(v)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Bouton href={c.aidee ? "/v3/particuliers#estimer" : "/v3#aides"}>{c.aidee ? "Calculer mon aide" : "Voir les autres aides"}</Bouton>
            <a className="lien inline-flex min-h-11 items-center" href="https://observatoire-dpe-audit.ademe.fr/">Retrouver ma lettre sur le site de l&apos;Ademe</a>
          </div>
        </div>
      </div>
    </>
  );
}
