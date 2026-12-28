import { Mentions } from "@/components/Commun";
import { Ouverture } from "@/components/p1/Base";
import { METAS } from "@/lib/metas";

export const metadata = METAS.mentions;

export default function MentionsLegales() {
  return (
    <>
      <Ouverture photo="fenetre" titre="Mentions légales et données personnelles" intro="Qui publie ce site, et ce que deviennent les informations que vous nous laissez." />
      <div className="pt-16"><Mentions /></div>
    </>
  );
}
