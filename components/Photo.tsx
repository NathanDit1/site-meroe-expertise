import Image from "next/image";
import { PHOTOS, type NomPhoto } from "@/lib/photos";

/** Photo qui remplit son parent, lequel doit être en position relative.
 *  `decor` : l'image n'apporte rien de plus que le texte voisin. */
export function Photo({ nom, sizes, decor = false, prioritaire = false, className = "" }: { nom: NomPhoto; sizes: string; decor?: boolean; prioritaire?: boolean; className?: string }) {
  const p = PHOTOS[nom];
  return <Image src={p.img} alt={decor ? "" : p.alt} fill sizes={sizes} preload={prioritaire} placeholder="blur" className={`object-cover ${className}`} />;
}
