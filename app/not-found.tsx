import { Bouton, EnTetePage } from "@/components/p1/Base";
import { Habillage } from "@/components/p1/Habillage";

export default function Introuvable() {
  return (
    <Habillage>
      <EnTetePage titre="Cette page n'existe pas" intro="L'adresse a peut-être changé. Repartez de l'accueil ou de la liste des aides.">
        <Bouton href="/">Aller à l&apos;accueil</Bouton>
        <Bouton second href="/aides">Voir les aides</Bouton>
      </EnTetePage>
    </Habillage>
  );
}
