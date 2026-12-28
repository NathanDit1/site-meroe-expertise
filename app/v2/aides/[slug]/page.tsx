import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Questions, Sources } from "@/components/Commun";
import { AppelContact, Bouton, Liste, Ouverture } from "@/components/p2/Base";
import { PHOTO_AIDE } from "@/components/p2/ListeAides";
import { AIDES, trouverAide } from "@/lib/aides";
import { FRANCE_RENOV_TEL } from "@/lib/site";
import { t } from "@/lib/typo";

export const dynamicParams = false;
export const generateStaticParams = () => AIDES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/v2/aides/[slug]">): Promise<Metadata> {
  const aide = trouverAide((await params).slug);
  return aide ? { title: aide.nom, description: aide.description, alternates: { canonical: `/aides/${aide.slug}` } } : {};
}

function Montants({ liste }: { liste: [string, string][] }) {
  return (
    <dl className="mt-5 space-y-5">
      {liste.map(([k, v]) => (
        <div key={k}>
          <dt className="text-base text-gris">{t(k)}</dt>
          <dd className="text-xl font-semibold">{t(v)}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function PageAide({ params }: PageProps<"/v2/aides/[slug]">) {
  const aide = trouverAide((await params).slug);
  if (!aide) notFound();
  const copro = aide.slug === "copropriete";
  return (
    <>
      <Ouverture photo={PHOTO_AIDE[aide.slug]} titre={aide.titre} intro={aide.reponse} />
      <div className="cadre grid gap-14 py-16 lg:grid-cols-[1fr_21rem] lg:gap-20 lg:py-24">
        <aside aria-label="Montants" className="rounded-2xl bg-voile p-6 sm:p-8 lg:order-last lg:self-start">
          <h2 className="titre-3 text-2xl">Combien l&apos;État paie</h2>
          <Montants liste={aide.chiffres} />
          <div className="mt-7">
            {aide.accompagne ? (
              <Bouton href={copro ? "/v2/coproprietes#immeuble" : "/v2/particuliers#estimer"}>{copro ? "Vérifier mon immeuble" : "Calculer mon aide"}</Bouton>
            ) : (
              <p>
                <strong>Nous ne montons pas encore ces dossiers.</strong> Un conseiller France Rénov&apos; vous oriente gratuitement au{" "}
                <a className="lien whitespace-nowrap" href={FRANCE_RENOV_TEL.lien}>{FRANCE_RENOV_TEL.affiche}</a>.
              </p>
            )}
          </div>
        </aside>
        <div className="space-y-14">
          <Liste titre="C'est pour vous si" points={aide.pour} />
          <Liste titre="Cette aide ne couvre pas" points={aide.pasPour} />
          {aide.exemple && (
            <section>
              <h2 className="titre-2">Un exemple chiffré</h2>
              <p className="mt-3 max-w-[56ch]">{t(aide.exemple.titre)}.</p>
              <dl className="mt-6 divide-y divide-trait border-y border-trait">
                {aide.exemple.lignes.map(([k, v]) => (
                  <div key={k} className="flex flex-wrap justify-between gap-x-6 py-3">
                    <dt className="text-gris">{t(k)}</dt>
                    <dd className="font-semibold tabular-nums">{t(v)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-base text-gris">{t(aide.exemple.note)}</p>
            </section>
          )}
          <section>
            <h2 className="titre-2 mb-6">Questions fréquentes</h2>
            <Questions liste={aide.questions} />
          </section>
          <Sources liste={aide.sources} />
          <p><Link className="lien inline-block py-2" href="/v2/aides">Comparer avec les autres aides</Link></p>
        </div>
      </div>
      {aide.accompagne && <AppelContact copro={copro} />}
    </>
  );
}
