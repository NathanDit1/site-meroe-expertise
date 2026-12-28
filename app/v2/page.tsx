import Link from "next/link";
import { Equipe } from "@/components/Equipe";
import { Aides } from "@/components/p2/Aides";
import { AppelContact, Bouton, Section } from "@/components/p2/Base";
import { Certifications } from "@/components/p2/Certifications";
import { Lettres } from "@/components/p2/Lettres";
import { Parcours } from "@/components/p2/Parcours";
import { Projet } from "@/components/p2/Projet";
import { Photo } from "@/components/Photo";
import { ETAPES_LOGEMENT } from "@/lib/etapes";

export const metadata = { alternates: { canonical: "/" } };

const ENTREES = [
  { photo: "porte", href: "/v2/particuliers", titre: "Votre logement", texte: "Une maison ou un appartement, pour l'habiter ou le louer." },
  { photo: "facade", href: "/v2/coproprietes", titre: "Votre copropriété", texte: "Un projet clair et chiffré, prêt pour l'assemblée générale." },
] as const;

export default function Accueil() {
  return (
    <>
      <section className="bg-grenat lg:grid lg:h-[calc(100svh-6rem)] lg:max-h-[56rem] lg:min-h-[36rem] lg:grid-cols-[max(41.6%,calc((100vw-80rem)/2+36rem))_1fr]">
        <div className="sombre flex flex-col items-start justify-center px-5 py-12 sm:px-10 lg:py-10 lg:pr-6 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <h1 className="max-w-[15ch] text-[clamp(2.5rem,1.2rem+2.9vw,4.1rem)] leading-[1.06]">Une rénovation pensée par un architecte, aidée par l&apos;État</h1>
          <p className="mt-6 max-w-[40ch] text-lg">
            On étudie votre logement, on monte le dossier d&apos;aides et on suit les travaux, partout en{" "}
            <span className="whitespace-nowrap">Île-de-France</span>.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Bouton clair href="/v2/contact">Parler de mon projet</Bouton>
            <Link href="/v2/particuliers#estimer" className="inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-8 hover:decoration-2">Calculer mon aide</Link>
          </div>
        </div>
        <Projet />
      </section>
      <p className="cadre py-5 text-base text-gris">
        <span aria-hidden className="mr-2.5 inline-block size-3.5 translate-y-0.5 border border-grenat/30 bg-ciel" />
        En bleu, ce que le projet ajoute : toit et murs isolés, fenêtres neuves, ventilation. Exemple fictif, dessiné sur une photo
        d&apos;illustration.
      </p>

      <Section titre="De quelle lettre partez-vous ?">
        <Lettres />
      </Section>

      <section aria-label="Votre situation" className="grid sm:grid-cols-2">
        {ENTREES.map((e) => (
          <div key={e.href} className="sombre group relative isolate flex h-[26rem] flex-col justify-end overflow-hidden px-5 pb-10 sm:h-[34rem] sm:px-10 lg:h-[42rem] lg:px-14 lg:pb-14">
            <Photo nom={e.photo} sizes="(min-width: 40rem) 50vw, 100vw" decor className="-z-20" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-grenat from-5% via-grenat/60 via-35% to-transparent to-65%" />
            <h2 className="text-[clamp(2rem,1.4rem+2.3vw,3.25rem)]">
              <Link href={e.href} className="underline decoration-1 underline-offset-[0.2em] group-hover:decoration-3 after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-8 focus-visible:after:outline-white">{e.titre}</Link>
            </h2>
            <p className="mt-3 max-w-[36ch] text-lg">{e.texte}</p>
          </div>
        ))}
      </section>

      <Section titre="Huit étapes, un seul contact" intro="Pour chacune, vous savez qui s'en occupe.">
        <Parcours etapes={ETAPES_LOGEMENT} />
      </Section>

      <Section fond id="aides" titre="Ce que l'État peut payer">
        <Aides />
      </Section>

      <section id="equipe" className="py-20 lg:py-32">
        <div className="cadre grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="relative h-80 sm:h-[30rem] lg:h-auto lg:min-h-[38rem]">
            <Photo nom="maquette" sizes="(min-width: 60rem) 45rem, 100vw" />
          </div>
          <div className="lg:py-8">
            <h2 className="mb-12 max-w-[15ch] text-[clamp(2rem,1.4rem+2.3vw,3.25rem)]">Un architecte et des spécialistes de l&apos;énergie</h2>
            <Equipe />
          </div>
        </div>
      </section>

      <Section fond titre="Agréments et certifications de l'équipe" intro="Chacun est au nom du professionnel qui fait le travail.">
        <Certifications />
      </Section>
      <AppelContact />
    </>
  );
}
