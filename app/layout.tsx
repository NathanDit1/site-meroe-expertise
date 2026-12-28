import type { Metadata, Viewport } from "next";
import { Comparer } from "@/components/Comparer";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Meroé Expertise, dossiers d'aides et suivi de travaux", template: "%s | Meroé Expertise" },
  description: "On monte votre dossier d'aides à la rénovation et on suit vos travaux, pour les propriétaires et les copropriétés d'Île-de-France.",
  robots: SITE.enLigne ? undefined : { index: false, follow: false },
  formatDetection: { telephone: false },
  openGraph: { locale: "fr_FR", siteName: SITE.nom, type: "website" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

/** Commun aux deux propositions. Chacune a ensuite ses polices, son en-tête
 *  et son pied de page : app/(p1)/layout.tsx et app/v2/layout.tsx. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="antialiased">
      <body>
        <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4 focus:text-black">
          Aller au contenu
        </a>
        {children}
        <Comparer />
      </body>
    </html>
  );
}
