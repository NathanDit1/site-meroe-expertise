import { Archivo, Atkinson_Hyperlegible_Next } from "next/font/google";
import type { ReactNode } from "react";
import { EncartFranceRenov } from "./Base";
import { Entete } from "./Entete";
import { Pied } from "./Pied";

const titre = Archivo({ variable: "--police-titre", subsets: ["latin"], axes: ["wdth"] });
const texte = Atkinson_Hyperlegible_Next({ variable: "--police-texte", subsets: ["latin"], adjustFontFallback: false });

export function Habillage({ children }: { children: ReactNode }) {
  return (
    <div data-proposition="3" className={`${titre.variable} ${texte.variable} flex min-h-dvh flex-col`}>
      <Entete />
      <main id="contenu" className="flex-1">{children}</main>
      <EncartFranceRenov />
      <Pied />
    </div>
  );
}
