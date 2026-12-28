"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { AMPLEUR, CATEGORIES, NOM_CATEGORIE, type Categorie } from "@/lib/bareme";
import { estimerAmpleur, estimerCopro, formatEuros, formatTaux, obligationsCopro, plafondsFoyer, type Obligation } from "@/lib/calculs";
import { t } from "@/lib/typo";

function Choix<T extends string>({ legende, options, valeur, onChange }: { legende: string; options: [T, string][]; valeur: T | null; onChange: (v: T) => void }) {
  const nom = useId();
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">{t(legende)}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map(([id, label]) => (
          <label key={id} className="choix">
            <input type="radio" className="sr-only" name={nom} checked={valeur === id} onChange={() => onChange(id)} />
            {t(label)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Cadre({ questions, resultat }: { questions: ReactNode; resultat: ReactNode }) {
  return (
    <div className="grid overflow-hidden rounded-(--rayon-cadre) border-2 border-encre bg-white lg:grid-cols-[1.15fr_1fr]">
      <div className="space-y-7 p-5 sm:p-8">{questions}</div>
      <div aria-live="polite" className="border-t-2 border-encre bg-white p-5 sm:p-8 lg:border-t-0 lg:border-l-2">
        {resultat}
      </div>
    </div>
  );
}

const Confidentialite = () => (
  <p className="text-base text-gris">Le calcul se fait sur votre appareil. Rien n&apos;est envoyé ni enregistré.</p>
);

export function EstimateurAmpleur({ base = "" }: { base?: string }) {
  const id = useId();
  const [classe, setClasse] = useState<"efg" | "abcd" | "inconnue" | null>(null);
  const [personnes, setPersonnes] = useState(2);
  const [categorie, setCategorie] = useState<Categorie | null>(null);
  const [gain, setGain] = useState<"deuxClasses" | "troisClasses">("deuxClasses");
  const [travaux, setTravaux] = useState(45000);

  const [p1, p2, p3] = plafondsFoyer(personnes);
  const tranches: Record<Categorie, string> = {
    tresModestes: `Jusqu'à ${formatEuros(p1)}`,
    modestes: `Jusqu'à ${formatEuros(p2)}`,
    intermediaires: `Jusqu'à ${formatEuros(p3)}`,
    superieurs: `Plus de ${formatEuros(p3)}`,
  };

  const r = categorie && estimerAmpleur({ categorie, gain, travauxHT: travaux });

  return (
    <Cadre
      questions={
        <>
          <Choix
            legende="Quelle est la classe énergie du logement ?"
            options={[["efg", "E, F ou G"], ["abcd", "A, B, C ou D"], ["inconnue", "Je ne sais pas"]]}
            valeur={classe}
            onChange={setClasse}
          />
          <div>
            <label htmlFor={`${id}-foyer`} className="mb-2 block font-semibold">Combien de personnes dans le foyer ?</label>
            <select id={`${id}-foyer`} className="champ sm:w-1/2" value={personnes} onChange={(e) => setPersonnes(Number(e.target.value))}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>{n === 1 ? "1 personne" : `${n} personnes`}</option>
              ))}
            </select>
          </div>
          <Choix
            legende="Quel est le revenu fiscal de référence du foyer ?"
            options={CATEGORIES.map((c) => [c, tranches[c]])}
            valeur={categorie}
            onChange={setCategorie}
          />
          <Choix
            legende="Combien de classes voulez-vous gagner ?"
            options={[["deuxClasses", "Deux classes"], ["troisClasses", "Trois classes ou plus"]]}
            valeur={gain}
            onChange={setGain}
          />
          <div>
            <label htmlFor={`${id}-travaux`} className="mb-2 flex flex-wrap justify-between gap-x-4 font-semibold">
              Montant des travaux, hors taxes
              <output htmlFor={`${id}-travaux`}>{formatEuros(travaux)}</output>
            </label>
            <input
              id={`${id}-travaux`} type="range" min={10000} max={120000} step={5000} value={travaux}
              onChange={(e) => setTravaux(Number(e.target.value))} aria-valuetext={formatEuros(travaux)}
              className="h-11 w-full accent-accent"
            />
          </div>
          <Confidentialite />
        </>
      }
      resultat={
        classe === "abcd" ? (
          <>
            <h3 className="titre-3">Cette aide ne s&apos;applique pas</h3>
            <p className="mt-3">
              Elle est réservée aux logements classés E, F ou G. D&apos;autres aides existent pour des travaux isolés, comme les primes
              des fournisseurs d&apos;énergie. Un conseiller France Rénov&apos; peut vous les présenter gratuitement.
            </p>
          </>
        ) : !r || !categorie ? (
          <>
            <h3 className="titre-3">Votre estimation</h3>
            <p className="mt-3 text-gris">
              Choisissez votre tranche de revenus : l&apos;aide possible et le reste à payer s&apos;affichent ici. Le revenu fiscal de
              référence est sur la première page de votre avis d&apos;imposition.
            </p>
          </>
        ) : (
          <>
            <h3 className="titre-3">Aide possible</h3>
            <p className="mt-1 font-titre text-4xl font-bold tabular-nums [font-stretch:112%]">{formatEuros(r.aide)}</p>
            <div aria-hidden className="mt-5 flex h-7 border-2 border-encre">
              <div className="bg-accent transition-[width] duration-300" style={{ width: `${(r.aide / r.travauxTTC) * 100}%` }} />
            </div>
            <dl className="mt-5 divide-y divide-trait border-y border-trait">
              {[
                ["Travaux, TVA comprise", formatEuros(r.travauxTTC)],
                ["Taux, revenus " + NOM_CATEGORIE[categorie], formatTaux(r.taux)],
                ["Travaux pris en compte", `${formatEuros(Math.min(travaux, r.plafond))} HT`],
                ["Reste à payer", formatEuros(r.reste)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-gris">{k}</dt>
                  <dd className="text-right font-semibold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-base text-gris">
              {classe !== "efg" && "Sous réserve que le logement soit classé E, F ou G. "}
              Estimation avec les taux 2026 et les plafonds de revenus 2027 en Île-de-France, pour une TVA à{" "}
              {t(`${(AMPLEUR.tva * 100).toLocaleString("fr-FR")} %`)}. Ce n&apos;est pas une promesse : l&apos;Anah décide.
            </p>
            <Link href={`${base}/contact`} className="mt-5 inline-flex min-h-12 items-center rounded-sm bg-accent px-5 font-semibold text-white hover:bg-accent-fonce">
              Faire vérifier mon cas
            </Link>
          </>
        )
      }
    />
  );
}

const VERDICT: Record<Obligation, string> = { oui: "Obligatoire", non: "Pas obligatoire", "a-verifier": "À vérifier" };

function Ligne({ nom, etat, texte }: { nom: string; etat: string; texte: string }) {
  return (
    <div className="py-4">
      <dt className="flex flex-wrap items-baseline justify-between gap-x-4 font-semibold">
        {nom}
        <span className="text-accent">{etat}</span>
      </dt>
      <dd className="mt-1 text-base text-gris">{t(texte)}</dd>
    </div>
  );
}

export function EstimateurCopro({ base = "" }: { base?: string }) {
  const id = useId();
  const [anneeEnCours] = useState(() => new Date().getFullYear());
  const [annee, setAnnee] = useState("");
  const [lots, setLots] = useState("");
  const [gain, setGain] = useState<"gain35" | "gain50">("gain35");
  const [passoire, setPassoire] = useState<"oui" | "non">("non");

  const a = Number(annee);
  const n = Number(lots);
  const anneeValide = /^\d{4}$/.test(annee) && a >= 1600 && a <= anneeEnCours;
  const lotsValides = Number.isInteger(n) && n >= 2 && n <= 2000;
  const o = anneeValide ? obligationsCopro(a, anneeEnCours) : null;
  const aide = lotsValides ? estimerCopro({ logements: n, gain, passoire: passoire === "oui" }) : null;
  const erreurAnnee = annee.length >= 4 && !anneeValide;
  const erreurLots = lots !== "" && lots !== "1" && !lotsValides;

  return (
    <Cadre
      questions={
        <>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-annee`} className="mb-2 block font-semibold">Année de construction</label>
              <input
                id={`${id}-annee`} className="champ" inputMode="numeric" maxLength={4} placeholder="Ex. 1968" value={annee}
                onChange={(e) => setAnnee(e.target.value.replace(/\D/g, ""))}
                aria-invalid={erreurAnnee} aria-describedby={erreurAnnee ? `${id}-err-annee` : undefined}
              />
              {erreurAnnee && <p id={`${id}-err-annee`} className="mt-1 text-base text-accent">Entrez une année entre 1600 et {anneeEnCours}.</p>}
            </div>
            <div>
              <label htmlFor={`${id}-lots`} className="mb-2 block font-semibold">Nombre de logements</label>
              <input
                id={`${id}-lots`} className="champ" inputMode="numeric" maxLength={4} placeholder="Ex. 30" value={lots}
                onChange={(e) => setLots(e.target.value.replace(/\D/g, ""))}
                aria-invalid={erreurLots} aria-describedby={erreurLots ? `${id}-err-lots` : undefined}
              />
              {erreurLots && <p id={`${id}-err-lots`} className="mt-1 text-base text-accent">Entrez un nombre entre 2 et 2 000.</p>}
            </div>
          </div>
          <Choix
            legende="Quel gain d'énergie visez-vous ?"
            options={[["gain35", "Au moins 35 %"], ["gain50", "Au moins 50 %"]]}
            valeur={gain}
            onChange={setGain}
          />
          <Choix
            legende="L'immeuble est classé F ou G et passerait en D ou mieux ?"
            options={[["oui", "Oui"], ["non", "Non, ou je ne sais pas"]]}
            valeur={passoire}
            onChange={setPassoire}
          />
          <Confidentialite />
        </>
      }
      resultat={
        !o && !aide ? (
          <>
            <h3 className="titre-3">Votre immeuble</h3>
            <p className="mt-3 text-gris">
              Indiquez l&apos;année de construction et le nombre de logements : les études obligatoires et l&apos;aide maximale
              s&apos;affichent ici.
            </p>
          </>
        ) : (
          <>
            <h3 className="titre-3">Votre immeuble</h3>
            <dl className="mt-3 divide-y divide-trait border-y border-trait">
              {o && (
                <>
                  <Ligne nom="DPE collectif" etat={VERDICT[o.dpeCollectif]}
                    texte={o.dpeCollectif === "a-verifier" ? "Tout dépend du permis de construire : l'obligation vise ceux déposés avant 2013." : o.dpeCollectif === "oui" ? "Le permis de construire date d'avant 2013." : "Le permis de construire est postérieur à 2012."} />
                  <Ligne nom="Projet de plan pluriannuel" etat={VERDICT[o.planTravaux]}
                    texte={o.planTravaux === "non" ? "Il concerne les immeubles de plus de 15 ans." : o.planTravaux === "oui" ? "L'immeuble a plus de 15 ans. Un diagnostic global sans travaux à prévoir en dispense." : "L'immeuble atteint 15 ans cette année : la date exacte compte."} />
                </>
              )}
              {aide && (o?.eligibleAide === false ? (
                <Ligne nom="MaPrimeRénov' Copropriété" etat="Pas encore" texte="L'immeuble doit avoir au moins 15 ans." />
              ) : (
                <Ligne nom="Aide aux travaux" etat={`${formatEuros(aide.aideMax)} au plus`}
                  texte={`${formatTaux(aide.taux)} de ${formatEuros(aide.plafondTravaux)} HT de travaux. S'ajoutent jusqu'à ${formatEuros(aide.aideAccompagnementMax)} pour l'accompagnement.`} />
              ))}
            </dl>
            <p className="mt-4 text-base text-gris">
              Règles générales de métropole, barème 2026. Il faut aussi une majorité de résidences principales et une copropriété à jour
              au registre national.
            </p>
            <Link href={`${base}/contact?profil=copropriete`} className="mt-5 inline-flex min-h-12 items-center rounded-sm bg-accent px-5 font-semibold text-white hover:bg-accent-fonce">
              Faire vérifier mon immeuble
            </Link>
          </>
        )
      }
    />
  );
}
