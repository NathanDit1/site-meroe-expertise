"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";

/** Passe d'une proposition à l'autre en restant sur la même page. Absent en ligne. */
export function Comparer() {
  const chemin = usePathname();
  if (SITE.enLigne) return null;
  const deux = chemin === "/v2" || chemin.startsWith("/v2/");
  const page = deux ? chemin.slice(3) : chemin === "/" ? "" : chemin;
  const style = (actif: boolean) =>
    `flex min-h-11 items-center rounded-full px-4 ${actif ? "bg-[#1b2230] text-white" : "text-[#1b2230] hover:bg-black/10"}`;
  return (
    <nav
      aria-label="Comparer les deux propositions"
      className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 rounded-full border border-black/15 bg-white p-1 text-base font-semibold whitespace-nowrap shadow-lg"
    >
      <Link className={style(!deux)} aria-current={deux ? undefined : "true"} href={page || "/"}>Proposition 1</Link>
      <Link className={style(deux)} aria-current={deux ? "true" : undefined} href={`/v2${page}`}>Proposition 2</Link>
    </nav>
  );
}
