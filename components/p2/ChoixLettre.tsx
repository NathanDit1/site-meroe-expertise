"use client";

import { useState } from "react";
import { CLASSES, type Lettre } from "@/lib/classes";
import { t } from "@/lib/typo";
import { Bouton } from "./Base";

export function ChoixLettre() {
  const [lettre, setLettre] = useState<Lettre>("F");
  const c = CLASSES.find((x) => x.lettre === lettre)!;
  return (
    <>
      <fieldset className="sombre">
        <legend className="cadre pb-4 text-lg font-semibold">{t("Quelle est la lettre de votre logement ?")}</legend>
        <div className="grid h-24 grid-cols-7 items-end lg:h-36">
          {CLASSES.map((x) => (
            <label
              key={x.lettre}
              style={{ backgroundColor: x.couleur }}
              className={`relative flex h-16 items-center justify-center text-3xl font-bold transition-[height] duration-200 hover:h-20 has-checked:h-24 has-checked:text-5xl has-focus-visible:z-1 has-focus-visible:outline-4 has-focus-visible:-outline-offset-8 has-focus-visible:outline-encre lg:h-24 lg:text-5xl lg:hover:h-28 lg:has-checked:h-36 lg:has-checked:text-7xl ${x.lettre === "G" ? "text-white has-focus-visible:outline-white" : "text-encre"}`}
            >
              <input type="radio" name="lettre" className="sr-only" checked={x.lettre === lettre} onChange={() => setLettre(x.lettre)} />
              {x.lettre}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="bg-white text-encre [--contour:var(--color-encre)]">
        <div className="cadre grid gap-8 py-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16 lg:py-14">
          <div aria-live="polite">
            <h2 className="titre-2">Votre logement est classé {c.lettre}</h2>
            <p className="mt-3 max-w-[46ch] text-lg">{t(c.resume)}</p>
          </div>
          <div>
            <dl className="divide-y divide-trait border-y border-trait">
              {[
                ["Aide pour une rénovation complète", c.aide],
                ["Lettre à viser après travaux", c.viser],
                ["Mise en location", c.location],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-x-6 py-3 sm:grid-cols-[1fr_1.1fr]">
                  <dt className="text-gris">{t(k)}</dt>
                  <dd className="font-semibold">{t(v)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              {c.aidee ? <Bouton href="/v2/particuliers#estimer">Calculer mon aide</Bouton> : <Bouton href="/v2/aides">Voir les autres aides</Bouton>}
              <a className="lien inline-flex min-h-11 items-center" href="https://observatoire-dpe-audit.ademe.fr/">Retrouver ma lettre sur le site de l&apos;Ademe</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
