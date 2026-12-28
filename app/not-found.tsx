import { Bouton, Ouverture } from "@/components/p1/Base";
import { Habillage } from "@/components/p1/Habillage";

export default function Introuvable() {
  return (
    <Habillage>
      <Ouverture photo="fenetre" titre="Cette page n'existe pas" intro="L'adresse a peut-être changé. Repartez de l'accueil ou de la liste des aides.">
        <Bouton clair href="/">Aller à l&apos;accueil</Bouton>
      </Ouverture>
    </Habillage>
  );
}
