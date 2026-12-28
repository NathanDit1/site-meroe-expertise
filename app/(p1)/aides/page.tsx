import { AppelContact, EnTetePage } from "@/components/p1/Base";
import { ListeAides } from "@/components/p1/ListeAides";
import { METAS } from "@/lib/metas";

export const metadata = METAS.aides;

export default function Aides() {
  return (
    <>
      <EnTetePage titre="Quatre aides, selon votre situation" intro="Partez de votre situation, pas du nom de l'aide. Chaque page dit qui y a droit, qui n'y a pas droit, et combien l'État paie." />
      <div className="cadre pb-16 lg:pb-24"><ListeAides /></div>
      <AppelContact />
    </>
  );
}
