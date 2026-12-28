"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";

const BASES = ["", "/v2", "/v3"];
/** La proposition 2 est une maquette courte : ailleurs, on renvoie à son accueil. */
const PAGES_V2 = ["", "/particuliers", "/coproprietes", "/contact", "/mentions-legales"];

/** Passe d'une proposition à l'autre en restant sur la même page. Absent en ligne. */
export function Comparer() {
  const chemin = usePathname();
  if (SITE.enLigne) return null;
  const actuelle = Math.max(0, BASES.findIndex((b) => b && (chemin === b || chemin.startsWith(`${b}/`))));
  const page = actuelle ? chemin.slice(3) : chemin === "/" ? "" : chemin;
  return (
    <nav
      aria-label="Comparer les propositions"
      className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center rounded-full border border-black/15 bg-white p-1 pl-5 text-base font-semibold whitespace-nowrap text-[#1b2230] shadow-lg lg:left-4 lg:translate-x-0 [--contour:#1b2230]"
    >
      <span className="mr-3">Proposition</span>
      {BASES.map((base, i) => (
        <Link
          key={base}
          href={i === 1 && !PAGES_V2.includes(page) ? base : `${base}${page}` || "/"}
          aria-label={`Proposition ${i + 1}`}
          aria-current={i === actuelle ? "true" : undefined}
          className={`grid size-11 place-items-center rounded-full ${i === actuelle ? "bg-[#1b2230] text-white" : "hover:bg-black/10"}`}
        >
          {i + 1}
        </Link>
      ))}
    </nav>
  );
}
