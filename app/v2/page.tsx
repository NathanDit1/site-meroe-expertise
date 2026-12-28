import Link from "next/link";
import { Questions } from "@/components/Commun";
import { AppelContact, Section } from "@/components/p2/Base";
import { Certifications } from "@/components/p2/Certifications";
import { ChoixLettre } from "@/components/p2/ChoixLettre";
import { Equipe } from "@/components/Equipe";
import { ListeAides } from "@/components/p2/ListeAides";
import { VousNous } from "@/components/p2/VousNous";
import { Photo } from "@/components/Photo";
import { QUESTIONS_ACCUEIL } from "@/lib/textes";

export const metadata = { alternates: { canonical: "/" } };

const ENTREES = [
  { photo: "pavillon", href: "/v2/particuliers", titre: "Je suis propriétaire", texte: "Une maison ou un appartement à rénover, pour l'habiter ou le louer.", place: "lg:col-span-7" },
  { photo: "tour", href: "/v2/coproprietes", titre: "Je m'occupe d'une copropriété", texte: "Un immeuble à étudier, un projet à chiffrer, une assemblée à convaincre.", place: "lg:col-span-5" },
] as const;

export default function Accueil() {
  return (
    <>
      <div className="relative isolate overflow-hidden bg-encre">
        <div className="absolute inset-0 -z-10">
          <Photo nom="toits" sizes="100vw" decor prioritaire className="object-[60%_30%]" />
          <div className="absolute inset-0 bg-linear-to-t from-encre from-20% via-encre/70 via-60% to-encre/15" />
          <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-encre/75 to-transparent" />
        </div>
        <div className="sombre cadre flex min-h-[calc(100svh-15rem)] flex-col justify-end pt-32 pb-10">
          <h1 className="titre-1 max-w-[19ch] lg:text-[4.25rem]">Passer de F à C sans se perdre dans les aides</h1>
          <p className="mt-5 max-w-[54ch] text-lg">
            On monte votre dossier et on suit vos travaux, de l&apos;audit au versement de l&apos;aide. Pour les propriétaires et les
            copropriétés d&apos;<span className="whitespace-nowrap">Île-de-France</span>.
          </p>
        </div>
        <ChoixLettre />
      </div>

      <section className="bg-voile py-16 lg:py-24">
        <div className="cadre">
          <h2 className="titre-2">Vous rénovez quoi ?</h2>
          <div className="mt-9 grid gap-10 lg:grid-cols-12 lg:gap-8">
            {ENTREES.map((e) => (
              <div key={e.href} className={`group relative ${e.place}`}>
                <div className="relative aspect-3/2 overflow-hidden rounded-xl lg:aspect-auto lg:h-[30rem]">
                  <Photo nom={e.photo} sizes="(min-width: 60rem) 55vw, 100vw" decor />
                </div>
                <h3 className="titre-3 mt-5 text-2xl">
                  <Link href={e.href} className="text-accent underline decoration-1 underline-offset-4 group-hover:decoration-3 after:absolute after:inset-0">{e.titre}</Link>
                </h3>
                <p className="mt-2 max-w-[42ch]">{e.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section titre="Votre part, et la nôtre" intro="Une rénovation aidée demande beaucoup de démarches. Voici celles qui vous reviennent, et celles que vous nous laissez.">
        <VousNous />
      </Section>

      <Section fond titre="Quatre aides de l'État, selon votre situation">
        <ListeAides />
      </Section>

      <section className="lg:relative">
        <div className="relative h-72 lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[46%]">
          <Photo nom="plans" sizes="(min-width: 60rem) 46vw, 100vw" />
        </div>
        <div className="cadre py-16 lg:py-24">
          <div className="lg:ml-[52%]">
            <h2 className="titre-2 mb-10">Un architecte et des spécialistes de l&apos;énergie</h2>
            <Equipe />
          </div>
        </div>
      </section>

      <Certifications />

      <Section titre="Ce qu'on nous demande en premier">
        <Questions liste={QUESTIONS_ACCUEIL} />
      </Section>
      <section className="relative h-72 lg:h-[30rem]">
        <Photo nom="chantier" sizes="100vw" />
      </section>
      <AppelContact />
    </>
  );
}
