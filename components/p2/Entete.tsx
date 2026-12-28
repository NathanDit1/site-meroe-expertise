"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MENU_V2, SITE } from "@/lib/site";

export function Marque() {
  return (
    <span className="flex items-center gap-3.5">
      {/* Un pignon et une pyramide de Méroé, au même angle. */}
      <svg aria-hidden viewBox="0 0 34 30" className="h-7 w-auto fill-none stroke-current" strokeWidth={1.75} strokeLinejoin="round">
        <path d="M1 29 12 2l11 27zM16.5 13 21 2l11 27h-9" />
      </svg>
      <span className="font-titre text-2xl leading-none whitespace-nowrap">{SITE.nom}</span>
    </span>
  );
}

export function Entete() {
  const chemin = usePathname();
  const [ouvert, setOuvert] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!ouvert) return;
    const fermer = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOuvert(false);
      bouton.current?.focus();
    };
    window.addEventListener("keydown", fermer);
    return () => window.removeEventListener("keydown", fermer);
  }, [ouvert]);

  return (
    <header className="relative z-20 bg-white">
      <div className="cadre flex h-20 items-center justify-between gap-6 lg:h-24">
        <Link href="/v2" aria-label={`${SITE.nom}, accueil`} className="flex min-h-11 items-center" onClick={() => setOuvert(false)}>
          <Marque />
        </Link>
        <button
          ref={bouton} type="button" aria-expanded={ouvert} aria-controls="menu" onClick={() => setOuvert(!ouvert)}
          className="min-h-11 font-semibold underline-offset-8 hover:underline lg:hidden"
        >
          {ouvert ? "Fermer" : "Menu"}
        </button>
        {/* Un lien du menu peut mener à une section de la page en cours : on ferme au clic. */}
        <nav
          id="menu" aria-label="Menu principal" onClick={() => setOuvert(false)}
          className={`${ouvert ? "block" : "hidden"} absolute inset-x-0 top-full border-b border-trait bg-white px-5 pb-10 lg:static lg:block lg:border-0 lg:p-0`}
        >
          <ul className="*:whitespace-nowrap lg:flex lg:items-center lg:gap-7 xl:gap-10">
            {MENU_V2.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href} aria-current={chemin === href ? "page" : undefined}
                  className="flex min-h-14 items-center underline-offset-8 hover:underline aria-[current]:underline max-lg:font-titre max-lg:text-3xl lg:min-h-11"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="mt-6 lg:mt-0">
              <Link href="/v2/contact" className="flex min-h-12 items-center justify-center rounded-sm border border-encre px-5 xl:px-6 font-semibold transition-colors hover:bg-encre hover:text-white">
                Parler de mon projet
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
