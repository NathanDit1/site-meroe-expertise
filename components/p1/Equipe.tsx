import { SITE } from "@/lib/site";
import { AConfirmer } from "@/components/Commun";

export function Equipe() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-t-2 border-encre text-left max-lg:block">
        <thead className="max-lg:sr-only">
          <tr className="border-b border-trait text-base text-gris">
            <th scope="col" className="py-3 pr-6 font-normal">Mission</th>
            <th scope="col" className="py-3 pr-6 font-normal">Qui la réalise</th>
            <th scope="col" className="py-3 font-normal">Ce que ça comprend</th>
          </tr>
        </thead>
        <tbody className="max-lg:block [&_td]:max-lg:block [&_td]:max-lg:py-0.5 [&_td]:lg:py-5 [&_td]:lg:pr-6 [&_th]:max-lg:block [&_th]:lg:py-5 [&_th]:lg:pr-6 [&_tr]:border-b [&_tr]:border-trait [&_tr]:align-top [&_tr]:max-lg:block [&_tr]:max-lg:py-5">
          <tr>
            <th scope="row" className="font-semibold">Accompagnement et dossier d&apos;aides</th>
            <td>{SITE.structureAgreee ?? <AConfirmer>nom de la structure agréée</AConfirmer>}</td>
            <td className="text-gris">Visites, plan de financement, dossier, suivi jusqu&apos;au versement</td>
          </tr>
          <tr>
            <th scope="row" className="font-semibold">Audit et diagnostics</th>
            <td><a className="lien" href={SITE.liens.diaExpert}>DIA Expert</a></td>
            <td className="text-gris">Audit énergétique, DPE collectif, diagnostic global, plan pluriannuel</td>
          </tr>
          <tr>
            <th scope="row" className="font-semibold">Conception et chantier</th>
            <td>Meroé Architecture</td>
            <td className="text-gris">Plans, autorisations, consultation des entreprises, sous contrat distinct</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
