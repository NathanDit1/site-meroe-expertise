"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MENU, SITE } from "@/lib/site";

export function Marque() {
  return (
    <span className="flex items-center gap-2.5">
      {/* Un mur existant et son isolant : le code du site en deux traits. */}
      <svg aria-hidden viewBox="0 0 18 28" className="h-7 w-auto">
        <rect width="6" height="28" className="fill-accent" />
        <rect x="8" width="10" height="28" className="fill-current" />
      </svg>
      <span className="font-titre text-lg leading-none font-bold [font-stretch:112%]">{SITE.nom}</span>
    </span>
  );
}

export function Entete() {
  const chemin = usePathname();
  // Le menu retient la page où il a été ouvert : changer de page le referme.
  const [ouvertSur, setOuvertSur] = useState<string | null>(null);
  const ouvert = ouvertSur === chemin;
  const bouton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!ouvert) return;
    const fermer = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOuvertSur(null);
      bouton.current?.focus();
    };
    window.addEventListener("keydown", fermer);
    return () => window.removeEventListener("keydown", fermer);
  }, [ouvert]);

  const actif = (href: string) => chemin === `/v3${href}` || chemin.startsWith(`/v3${href}/`);

  return (
    <header className="sticky top-0 z-20 border-b-2 border-encre bg-white">
      <div className="cadre flex min-h-16 items-center justify-between gap-6">
        <Link href="/v3" aria-label={`${SITE.nom}, accueil`} className="flex min-h-11 items-center">
          <Marque />
        </Link>
        <button
          ref={bouton}
          type="button"
          aria-expanded={ouvert}
          aria-controls="menu"
          onClick={() => setOuvertSur(ouvert ? null : chemin)}
          className="-mr-3 min-h-11 px-3 font-semibold lg:hidden"
        >
          {ouvert ? "Fermer" : "Menu"}
        </button>
        <nav
          id="menu"
          aria-label="Menu principal"
          className={`${ouvert ? "block" : "hidden"} absolute inset-x-0 top-full border-b-2 border-encre bg-white px-5 pb-6 lg:static lg:block lg:border-0 lg:p-0`}
        >
          <ul className="lg:flex lg:items-center lg:gap-6">
            {MENU.map(({ href, label }) => (
              <li key={href} className="border-b border-trait lg:border-0">
                <Link
                  href={`/v3${href}`}
                  aria-current={actif(href) ? "page" : undefined}
                  className={`flex min-h-12 items-center text-base underline-offset-8 hover:underline ${actif(href) ? "font-semibold underline decoration-accent decoration-3" : ""}`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="mt-5 lg:mt-0">
              <Link
                href="/v3/contact"
                className="flex min-h-11 items-center justify-center rounded-sm bg-accent px-4 text-base font-semibold text-white hover:bg-accent-fonce"
              >
                Nous contacter
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
