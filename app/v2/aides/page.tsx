import { AppelContact, Ouverture } from "@/components/p2/Base";
import { ListeAides } from "@/components/p2/ListeAides";
import { METAS } from "@/lib/metas";

export const metadata = METAS.aides;

export default function Aides() {
  return (
    <>
      <Ouverture photo="balcons" titre="Quatre aides, selon votre situation" intro="Partez de votre situation, pas du nom de l'aide. Chaque page dit qui y a droit, qui n'y a pas droit, et combien l'État paie." />
      <div className="cadre py-16 lg:py-24"><ListeAides /></div>
      <AppelContact />
    </>
  );
}
