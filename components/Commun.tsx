import type { ReactNode } from "react";
import { VERIFIE_LE } from "@/lib/bareme";
import { PHOTOS } from "@/lib/photos";
import { SITE } from "@/lib/site";
import { t } from "@/lib/typo";

/** Repère jaune sur une information que l'on n'a pas encore. Disparaît en ligne. */
export function AConfirmer({ children }: { children: ReactNode }) {
  if (SITE.enLigne) return null;
  return <mark className="rounded-xs bg-jaune px-1.5 py-0.5 text-encre">À confirmer : {children}</mark>;
}

export function Questions({ liste }: { liste: [string, string][] }) {
  return (
    <div className="max-w-[46rem] border-t-2 border-encre">
      {liste.map(([question, reponse]) => (
        <details key={question} className="group border-b border-trait">
          <summary className="flex min-h-14 list-none items-center justify-between gap-6 py-3 font-semibold hover:text-accent">
            {t(question)}
            <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0 stroke-current" strokeWidth={2.5}>
              <path d="M0 8h16" />
              <path d="M8 0v16" className="group-open:hidden" />
            </svg>
          </summary>
          <p className="max-w-[62ch] pb-5 text-gris">{t(reponse)}</p>
        </details>
      ))}
    </div>
  );
}

export function Sources({ liste }: { liste: [string, string][] }) {
  return (
    <p className="text-base text-gris">
      Montants vérifiés le {VERIFIE_LE}. Sources :{" "}
      {liste.map(([nom, url], i) => (
        <span key={nom}>
          {i > 0 && ", "}
          <a href={url} className="underline underline-offset-4 hover:text-encre">
            {nom}
          </a>
        </span>
      ))}
      . Seule l&apos;Anah décide du montant accordé.
    </p>
  );
}

export function CreditsPhotos() {
  return (
    <section>
      <h2 className="titre-2">Photographies</h2>
      <p>Images d&apos;illustration sous licence Unsplash. Elles ne montrent pas nos chantiers.</p>
      <ul className="mt-3 max-w-[62ch] columns-1 sm:columns-2">
        {Object.values(PHOTOS).map((p) => (
          <li key={p.page}>
            <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={`https://unsplash.com/photos/${p.page}`}>
              {p.sujet}, {p.par}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Mentions() {
  return (
    <div className="cadre space-y-10 pb-16 lg:pb-24 [&_p]:mt-3 [&_p]:max-w-[62ch]">
      <section>
        <h2 className="titre-2">Éditeur</h2>
        <p><AConfirmer>nom, forme juridique, adresse, SIREN, responsable de la publication</AConfirmer></p>
      </section>
      <section>
        <h2 className="titre-2">Hébergeur</h2>
        <p><AConfirmer>hébergeur choisi et son adresse</AConfirmer></p>
      </section>
      <section>
        <h2 className="titre-2">Vos données</h2>
        <p>Le formulaire nous transmet ce que vous écrivez, uniquement pour vous répondre. Nous ne demandons pas vos revenus.</p>
        <p>Les estimations se calculent sur votre appareil. Elles ne nous sont pas envoyées.</p>
        <p>Vous pouvez demander à voir, corriger ou supprimer vos données. {SITE.email ?? <AConfirmer>adresse e-mail et durée de conservation</AConfirmer>}</p>
        <p>En cas de désaccord, vous pouvez saisir la <a className="lien" href="https://www.cnil.fr/fr/plaintes">CNIL</a>.</p>
      </section>
      <CreditsPhotos />
    </div>
  );
}
