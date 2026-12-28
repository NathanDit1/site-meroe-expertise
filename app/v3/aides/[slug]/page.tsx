import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Questions, Sources } from "@/components/Commun";
import { AppelContact, Bouton, EnTetePage, Section } from "@/components/p3/Base";
import { AIDES, trouverAide } from "@/lib/aides";
import { FRANCE_RENOV_TEL, SITE } from "@/lib/site";
import { t } from "@/lib/typo";

export const dynamicParams = false;
export const generateStaticParams = () => AIDES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/v3/aides/[slug]">): Promise<Metadata> {
  const aide = trouverAide((await params).slug);
  return aide ? { title: aide.nom, description: aide.description, alternates: { canonical: `/aides/${aide.slug}` } } : {};
}

function Lignes({ liste }: { liste: [string, string][] }) {
  return (
    <dl className="border-t-2 border-encre">
      {liste.map(([k, v]) => (
        <div key={k} className="flex flex-wrap justify-between gap-x-6 border-b border-trait py-3">
          <dt className="text-gris">{t(k)}</dt>
          <dd className="font-semibold tabular-nums">{t(v)}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function PageAide({ params }: PageProps<"/v3/aides/[slug]">) {
  const aide = trouverAide((await params).slug);
  if (!aide) notFound();
  const copro = aide.slug === "copropriete";
  return (
    <>
      <EnTetePage titre={aide.titre} intro={aide.reponse}>
        {aide.accompagne ? (
          <>
            <Bouton href={copro ? "/v3/coproprietes#immeuble" : "/v3/particuliers#estimer"}>{copro ? "Vérifier mon immeuble" : "Estimer mon aide"}</Bouton>
            <Bouton second href={copro ? "/v3/contact?profil=copropriete" : "/v3/contact"}>{copro ? "Décrire mon immeuble" : "Décrire mon logement"}</Bouton>
          </>
        ) : (
          <div className="border-l-4 border-jaune pl-4">
            <p className="max-w-[56ch] font-semibold">Nous ne montons pas encore ces dossiers.</p>
            <p className="max-w-[56ch]">
              Un conseiller France Rénov&apos; vous oriente gratuitement vers une structure habilitée, au{" "}
              <a className="lien whitespace-nowrap" href={FRANCE_RENOV_TEL.lien}>{FRANCE_RENOV_TEL.affiche}</a> ou sur{" "}
              <a className="lien" href={SITE.liens.franceRenov}>france-renov.gouv.fr</a>.
            </p>
          </div>
        )}
      </EnTetePage>
      <Section fond titre="Combien l'État paie">
        <div className={aide.exemple ? "grid gap-12 lg:grid-cols-2" : "max-w-[40rem]"}>
          <Lignes liste={aide.chiffres} />
          {aide.exemple && (
            <div className="bg-white p-5 sm:p-7">
              <h3 className="titre-3">{t(aide.exemple.titre)}</h3>
              <div className="mt-5"><Lignes liste={aide.exemple.lignes} /></div>
              <p className="mt-4 text-base text-gris">{t(aide.exemple.note)}</p>
            </div>
          )}
        </div>
        <div className="mt-8"><Sources liste={aide.sources} /></div>
      </Section>
      <Section titre="Qui y a droit">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="titre-3">C&apos;est pour vous si</h3>
            <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-encre">{aide.pour.map((p) => <li key={p}>{t(p)}</li>)}</ul>
          </div>
          <div>
            <h3 className="titre-3">Cette aide ne couvre pas</h3>
            <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-encre">{aide.pasPour.map((p) => <li key={p}>{t(p)}</li>)}</ul>
          </div>
        </div>
      </Section>
      <Section fond titre="Questions fréquentes">
        <Questions liste={aide.questions} />
        <p className="mt-8"><Link className="lien inline-block py-2" href="/v3/aides">Comparer avec les autres aides</Link></p>
      </Section>
      {aide.accompagne && <AppelContact profil={copro ? "copropriete" : undefined} />}
    </>
  );
}
