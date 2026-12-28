"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MENU, SITE } from "@/lib/site";

export function Marque() {
  return (
    <span className="flex items-center gap-3">
      {/* La forme d'une lettre du DPE, celle que le site aide à changer. */}
      <svg aria-hidden viewBox="0 0 34 26" className="h-6 w-auto fill-current">
        <path d="M0 0h22l12 13-12 13H0z" />
      </svg>
      <span className="font-titre text-xl leading-none font-semibold">{SITE.nom}</span>
    </span>
  );
}

export function Entete() {
  const chemin = usePathname();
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

  const actif = (href: string) => chemin === `/v2${href}` || chemin.startsWith(`/v2${href}/`);

  return (
    <header className={`sombre absolute inset-x-0 top-0 z-20 ${ouvert ? "max-lg:bg-encre" : ""}`}>
      <div className="cadre flex min-h-20 items-center justify-between gap-6">
        <Link href="/v2" aria-label={`${SITE.nom}, accueil`} className="flex min-h-11 items-center">
          <Marque />
        </Link>
        <button
          ref={bouton}
          type="button"
          aria-expanded={ouvert}
          aria-controls="menu"
          onClick={() => setOuvertSur(ouvert ? null : chemin)}
          className="min-h-11 rounded-full border border-white/70 px-5 font-semibold lg:hidden"
        >
          {ouvert ? "Fermer" : "Menu"}
        </button>
        <nav
          id="menu"
          aria-label="Menu principal"
          className={`${ouvert ? "block" : "hidden"} absolute inset-x-0 top-full bg-encre px-5 pb-8 lg:static lg:block lg:bg-transparent lg:p-0`}
        >
          <ul className="lg:flex lg:items-center lg:gap-7">
            {MENU.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={`/v2${href}`}
                  aria-current={actif(href) ? "page" : undefined}
                  className={`flex min-h-13 items-center decoration-2 underline-offset-8 hover:underline max-lg:font-titre max-lg:text-2xl lg:min-h-11 lg:text-base ${actif(href) ? "underline" : ""}`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="mt-6 lg:mt-0">
              <Link href="/v2/contact" className="flex min-h-11 items-center justify-center rounded-full bg-white px-5 text-base font-semibold text-encre hover:bg-voile">
                Nous contacter
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
