import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { AConfirmer } from "../Commun";

export function Equipe() {
  const metiers: [string, ReactNode, string][] = [
    ["Le dossier et l'accompagnement", SITE.structureAgreee ?? <AConfirmer key="s">nom de la structure agréée</AConfirmer>, "Visites, plan de financement, dossier, suivi jusqu'au versement."],
    ["L'audit et les diagnostics", <a key="d" className="lien" href={SITE.liens.diaExpert}>DIA Expert</a>, "Audit énergétique, DPE collectif, diagnostic global, plan pluriannuel."],
    ["La conception et le chantier", "Meroé Architecture", "Plans, autorisations et consultation des entreprises, sous contrat distinct."],
  ];
  return (
    <dl className="space-y-8">
      {metiers.map(([mission, qui, detail]) => (
        <div key={mission}>
          <dt className="font-titre text-2xl font-semibold">{mission}</dt>
          <dd className="mt-1 font-semibold">{qui}</dd>
          <dd className="mt-1 max-w-[48ch] text-gris">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}
