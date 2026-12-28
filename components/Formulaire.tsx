"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { verifierDemande, type Erreurs, type Profil } from "@/lib/demande";

type Etat = { type: "saisie" } | { type: "envoi" } | { type: "envoye" } | { type: "echec"; message: string };

function Champ({ nom, label, aide, erreur, children, ...props }: { nom: string; label: string; aide?: string; erreur?: string; children?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  const description = [aide && `${nom}-aide`, erreur && `${nom}-erreur`].filter(Boolean).join(" ") || undefined;
  const commun = { id: nom, name: nom, className: "champ", "aria-invalid": erreur ? true : undefined, "aria-describedby": description };
  return (
    <div>
      <label htmlFor={nom} className="mb-1.5 block font-semibold">{label}</label>
      {aide && <p id={`${nom}-aide`} className="mb-1.5 text-base text-gris">{aide}</p>}
      {children ? <select {...commun} defaultValue="">{children}</select> : <input {...commun} {...props} />}
      {erreur && <p id={`${nom}-erreur`} className="mt-1.5 text-base font-semibold text-accent">{erreur}</p>}
    </div>
  );
}

const options = (liste: string[]) => [<option key="" value="">Choisir</option>, ...liste.map((o) => <option key={o}>{o}</option>)];

export function FormulaireSelonLien({ base = "" }: { base?: string }) {
  return <Formulaire base={base} initial={useSearchParams().get("profil") === "copropriete" ? "copropriete" : "particulier"} />;
}

export function Formulaire({ initial, base = "" }: { initial: Profil; base?: string }) {
  const [profil, setProfil] = useState<Profil>(initial);
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [etat, setEtat] = useState<Etat>({ type: "saisie" });
  const formulaire = useRef<HTMLFormElement>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const copro = profil === "copropriete";

  useEffect(() => {
    if (etat.type === "envoye") confirmation.current?.focus();
  }, [etat]);

  function montrerErreurs(e: Erreurs) {
    setErreurs(e);
    const premier = Array.from(formulaire.current?.elements ?? []).find((c) => "name" in c && e[(c as HTMLInputElement).name]);
    (premier as HTMLElement | undefined)?.focus();
  }

  async function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (etat.type === "envoi") return;
    const donnees = new FormData(e.currentTarget);
    const corps = { ...Object.fromEntries(donnees), profil, etudes: donnees.getAll("etudes").join(", ") };
    const controle = verifierDemande(corps);
    if (!controle.valide) {
      setEtat({ type: "saisie" });
      return montrerErreurs(controle.erreurs);
    }
    setErreurs({});
    setEtat({ type: "envoi" });
    try {
      const reponse = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corps) });
      if (reponse.ok) return setEtat({ type: "envoye" });
      const detail = await reponse.json().catch(() => ({}));
      if (detail.erreurs) montrerErreurs(detail.erreurs);
      setEtat({ type: "echec", message: detail.message ?? "La demande n'est pas partie. Réessayez dans quelques minutes." });
    } catch {
      setEtat({ type: "echec", message: "La connexion a été coupée. Vérifiez votre réseau, puis réessayez : vos réponses sont toujours là." });
    }
  }

  if (etat.type === "envoye") {
    return (
      <div className="rounded-(--rayon-cadre) border-2 border-encre p-6 sm:p-8">
        <h2 ref={confirmation} tabIndex={-1} className="titre-2">Demande envoyée</h2>
        <p className="mt-4">On vous répond avec les coordonnées que vous avez laissées. En attendant, ne signez aucun devis.</p>
        <button type="button" className="lien mt-4 min-h-11" onClick={() => setEtat({ type: "saisie" })}>Envoyer une autre demande</button>
      </div>
    );
  }

  return (
    <form ref={formulaire} onSubmit={envoyer} noValidate className="space-y-6">
      <fieldset>
        <legend className="mb-2 font-semibold">Votre demande concerne</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {([["particulier", "Mon logement"], ["copropriete", "Une copropriété"]] as const).map(([id, label]) => (
            <label key={id} className="choix">
              <input type="radio" className="sr-only" name="profil" value={id} checked={profil === id} onChange={() => { setProfil(id); setErreurs({}); }} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <Champ nom="nom" label="Votre nom" autoComplete="name" erreur={erreurs.nom} />
        {copro ? (
          <Champ nom="fonction" label="Votre rôle">{options(["Membre du conseil syndical", "Syndic professionnel", "Syndic bénévole", "Copropriétaire"])}</Champ>
        ) : (
          <Champ nom="logement" label="Votre logement">{options(["Une maison", "Un appartement"])}</Champ>
        )}
        <Champ nom="telephone" label="Téléphone" type="tel" autoComplete="tel" erreur={erreurs.telephone} />
        <Champ nom="email" label="E-mail" type="email" autoComplete="email" erreur={erreurs.email} />
        <Champ nom="commune" label={copro ? "Commune de l'immeuble" : "Commune du logement"} autoComplete="address-level2" erreur={erreurs.commune} />
        {copro ? (
          <Champ nom="lots" label="Nombre de logements" inputMode="numeric" erreur={erreurs.lots} />
        ) : (
          <Champ nom="classe" label="Classe énergie">{options(["Je ne sais pas", "A, B, C ou D", "E", "F", "G"])}</Champ>
        )}
      </div>

      {copro && (
        <>
          <fieldset>
            <legend className="mb-2 font-semibold">Études déjà faites</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {["DPE collectif", "Audit énergétique", "Diagnostic global (DTG)", "Plan pluriannuel"].map((e) => (
                <label key={e} className="flex min-h-11 items-center gap-3">
                  <input type="checkbox" name="etudes" value={e} className="size-5 accent-accent" />
                  {e}
                </label>
              ))}
            </div>
          </fieldset>
          <Champ nom="assemblee" label="Prochaine assemblée générale" aide="Le mois suffit, si vous le connaissez." />
        </>
      )}

      <div>
        <label htmlFor="message" className="mb-1.5 block font-semibold">Votre projet, en quelques mots</label>
        <textarea id="message" name="message" rows={4} maxLength={3000} className="champ" />
      </div>
      <div hidden>
        <label>Ne pas remplir<input name="site" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {etat.type === "echec" && <p role="alert" className="border-2 border-accent p-4 font-semibold">{etat.message}</p>}
      <button type="submit" aria-disabled={etat.type === "envoi"} className="min-h-12 rounded-sm bg-accent px-6 font-semibold text-white hover:bg-accent-fonce aria-disabled:bg-gris">
        {etat.type === "envoi" ? "Envoi en cours" : "Envoyer ma demande"}
      </button>
      <p className="text-base text-gris">
        Le nom, la commune et un téléphone ou un e-mail suffisent. Ces informations servent uniquement à vous répondre.{" "}
        <Link className="underline underline-offset-4" href={`${base}/mentions-legales`}>Vos données</Link>
      </p>
    </form>
  );
}
