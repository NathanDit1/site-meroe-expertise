import { Mentions } from "@/components/Commun";
import { EnTetePage } from "@/components/p3/Base";
import { METAS } from "@/lib/metas";

export const metadata = METAS.mentions;

export default function MentionsLegales() {
  return (
    <>
      <EnTetePage titre="Mentions légales et données personnelles" intro="Qui publie ce site, et ce que deviennent les informations que vous nous laissez." />
      <Mentions />
    </>
  );
}
