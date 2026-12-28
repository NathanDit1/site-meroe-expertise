import Link from "next/link";
import { AIDES } from "@/lib/aides";
import { VERIFIE_LE } from "@/lib/bareme";
import { FRANCE_RENOV_TEL } from "@/lib/site";
import { t } from "@/lib/typo";
import { EmblemeAide } from "../EmblemeAide";

/** Les quatre aides : la situation et le montant d'abord, les règles au clic. */
export function Aides() {
  return (
    <>
      <div className="border-b border-trait">
        {AIDES.map((a) => {
          const copro = a.slug === "copropriete";
          return (
            <details key={a.slug} className="group border-t border-trait">
              <summary className="grid cursor-pointer list-none grid-cols-[3rem_1fr_1.25rem] items-center gap-x-4 gap-y-2 py-8 lg:grid-cols-[4.5rem_1.25fr_1fr_1.5rem] lg:gap-x-8 lg:py-9">
                <span className="row-span-2 grid size-12 place-items-center self-start rounded-full bg-grenat text-white outline-1 -outline-offset-3 outline-white/50 lg:row-span-1 lg:size-18 lg:self-center">
                  <EmblemeAide slug={a.slug} className="size-7 lg:size-10" epaisseur={1.8} ajout="stroke-current" />
                </span>
                <div className="col-start-2">
                  <h3 className="text-2xl group-hover:underline group-hover:decoration-1 group-hover:underline-offset-8 lg:text-3xl">{t(a.situation)}</h3>
                  <p className="mt-1.5 font-semibold">{t(a.nom)}</p>
                </div>
                <p className="col-start-2 font-titre text-xl text-accent lg:col-start-3 lg:text-3xl">{t(a.montant)}</p>
                <svg aria-hidden viewBox="0 0 24 24" className="col-start-3 row-span-2 row-start-1 size-6 fill-none stroke-current lg:col-start-4 lg:row-span-1" strokeWidth={1.5}>
                  <path d="M0 12h24" />
                  <path d="M12 0v24" className="group-open:hidden" />
                </svg>
              </summary>
              <div className="grid gap-x-16 gap-y-8 pb-12 lg:grid-cols-[1.25fr_1fr_1.5rem] lg:pl-[6.5rem]">
                <div>
                  <p className="max-w-[56ch]">{t(a.reponse)}</p>
                  <p className="mt-6">
                    {a.accompagne ? (
                      <Link className="lien inline-flex min-h-11 items-center" href={copro ? "/v3/coproprietes#immeuble" : "/v3/particuliers#estimer"}>
                        {copro ? "Vérifier mon immeuble" : "Calculer mon aide"}
                      </Link>
                    ) : (
                      <>
                        Nous ne montons pas encore ces dossiers. Un conseiller France Rénov&apos; vous oriente gratuitement au{" "}
                        <a className="lien whitespace-nowrap" href={FRANCE_RENOV_TEL.lien}>{FRANCE_RENOV_TEL.affiche}</a>.
                      </>
                    )}
                  </p>
                </div>
                <div>
                  <p className="font-semibold">C&apos;est pour vous si</p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-gris marker:text-accent">
                    {a.pour.map((p) => <li key={p}>{t(p)}</li>)}
                  </ul>
                </div>
              </div>
            </details>
          );
        })}
      </div>
      <p className="mt-6 max-w-[70ch] text-base text-gris">
        Montants maximums du barème 2026, vérifiés le {VERIFIE_LE}. Ils dépendent des travaux et, pour un logement, de vos revenus. Seule
        l&apos;Anah décide du montant accordé.
      </p>
    </>
  );
}
