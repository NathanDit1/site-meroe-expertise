import type { Metadata } from "next";
import Link from "next/link";
import { Questions } from "@/components/Commun";
import { AppelContact, Section } from "@/components/p3/Base";
import { Certifications } from "@/components/p3/Certifications";
import { Equipe } from "@/components/p3/Equipe";
import { Fil } from "@/components/p3/Fil";
import { ListeAides } from "@/components/p3/ListeAides";
import { Rue } from "@/components/p3/Rue";
import { Photo } from "@/components/Photo";
import { ETAPES_LOGEMENT } from "@/lib/etapes";
import { QUESTIONS_ACCUEIL } from "@/lib/textes";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Les deux couleurs du dessin, retrouvées sur de vraies photos. */
const ENLEVER_AJOUTER = [
  { photo: "fenetre", fond: "bg-jaune text-encre", titre: "Ce qu'on enlève", texte: "Les vieilles fenêtres : la chaleur sort par la vitre et par les joints." },
  { photo: "isolation", fond: "bg-accent text-white", titre: "Ce qu'on ajoute", texte: "De l'isolant dans les murs, posé jusqu'au bord des fenêtres pour couper les passages du froid." },
] as const;

export default function Accueil() {
  return (
    <>
      <div className="cadre pt-8 pb-4 lg:pt-10">
        <h1 className="titre-1 max-w-[24ch]">On monte votre dossier d&apos;aides et on suit vos travaux</h1>
      </div>
      <Rue>
        <p className="max-w-[46ch] text-lg">
          Un architecte et des spécialistes de l&apos;énergie vous accompagnent en <span className="whitespace-nowrap">Île-de-France</span>, de
          l&apos;audit à la fin du chantier.
        </p>
      </Rue>
      <Section
        titre="Qui fait quoi, du premier appel au versement"
        intro="Suivez le fil rouge : il passe chez celui qui a la main. Voici le parcours pour un logement. Celui d'une copropriété passe en plus par le vote de l'assemblée."
      >
        <Fil etapes={ETAPES_LOGEMENT} />
        <p className="mt-6">
          <Link className="lien inline-block py-2" href="/v3/coproprietes#parcours">Voir le parcours d&apos;une copropriété</Link>
        </p>
      </Section>
      <section className="border-y-2 border-encre" aria-label="Ce qu'on enlève, ce qu'on ajoute">
        <div className="grid sm:grid-cols-2">
          {ENLEVER_AJOUTER.map((e) => (
            <figure key={e.photo} className="flex flex-col">
              <div className="relative aspect-3/2 lg:aspect-2/1">
                <Photo nom={e.photo} sizes="(min-width: 40rem) 50vw, 100vw" />
              </div>
              <figcaption className={`flex-1 px-5 py-6 lg:px-10 ${e.fond}`}>
                <h2 className="titre-3">{e.titre}</h2>
                <p className="mt-1.5 max-w-[44ch]">{e.texte}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <Section fond titre="Quelle aide pour votre situation ?">
        <ListeAides />
      </Section>
      <Section titre="Trois métiers, chacun son rôle" intro="Une rénovation aidée demande un accompagnateur agréé, un audit et parfois un architecte. Nous réunissons les trois.">
        <Equipe />
      </Section>
      <Section titre="Agréments et certifications de l'équipe" intro="Chacun est au nom du professionnel qui fait le travail.">
        <Certifications />
      </Section>
      <Section fond titre="Les questions qu'on nous pose en premier">
        <Questions
          liste={QUESTIONS_ACCUEIL}
        />
      </Section>
      <AppelContact />
    </>
  );
}
