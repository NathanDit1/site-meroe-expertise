import { t } from "@/lib/typo";

const VOUS = [
  "Décrire votre logement",
  "Rencontrer un conseiller France Rénov', c'est gratuit et obligatoire",
  "Choisir les travaux et les entreprises",
  "Valider le dossier depuis votre compte France Rénov'",
  "Signer les devis, une fois le dossier déposé",
];
const NOUS = [
  "Vérifier qu'une aide est possible",
  "Préparer votre rendez-vous France Rénov'",
  "Visiter le logement et faire l'audit énergétique",
  "Chiffrer plusieurs scénarios de travaux",
  "Comparer les devis des entreprises",
  "Établir le plan de financement",
  "Monter le dossier d'aides",
  "Répondre aux questions de l'Anah",
  "Suivre le chantier et faire la visite de fin",
  "Préparer la demande de versement",
];

/** Deux listes de longueurs différentes : c'est la longueur qui rassure. */
export function VousNous() {
  return (
    <>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-start lg:gap-0">
        <div className="lg:pt-10 lg:pr-14">
          <h3 className="titre-2">Vous</h3>
          <ul className="mt-5 divide-y divide-trait border-y border-trait">
            {VOUS.map((v) => <li key={v} className="py-3.5">{t(v)}</li>)}
          </ul>
        </div>
        <div className="sombre -mx-5 bg-encre px-5 py-10 sm:mx-0 sm:rounded-2xl sm:px-10">
          <h3 className="titre-2">Nous</h3>
          <ul className="mt-5 divide-y divide-white/25 border-y border-white/25">
            {NOUS.map((v) => <li key={v} className="py-3.5">{t(v)}</li>)}
          </ul>
        </div>
      </div>
      <p className="mt-8 max-w-[62ch] text-lg">
        Entre le dépôt et les travaux, c&apos;est l&apos;Anah qui décide. Sa réponse peut prendre plusieurs mois : on vous tient au
        courant.
      </p>
    </>
  );
}
