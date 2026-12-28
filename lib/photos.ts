import balcons from "@/photos/balcons.jpg";
import chantier from "@/photos/chantier.jpg";
import degrade from "@/photos/degrade.jpg";
import douche from "@/photos/douche.jpg";
import facade from "@/photos/facade.jpg";
import fenetre from "@/photos/fenetre.jpg";
import isolation from "@/photos/isolation.jpg";
import maquette from "@/photos/maquette.jpg";
import pavillon from "@/photos/pavillon.jpg";
import piece from "@/photos/piece.jpg";
import plans from "@/photos/plans.jpg";
import porte from "@/photos/porte.jpg";
import toits from "@/photos/toits.jpg";
import tour from "@/photos/tour.jpg";

/** Photos d'illustration, licence Unsplash. `page` : identifiant sur unsplash.com/photos/.
 *  À remplacer par de vraies photos de Meroé Expertise dès qu'il y en a. */
export const PHOTOS = {
  toits: { img: toits, sujet: "Toits de Paris au coucher du soleil", alt: "Immeubles parisiens au coucher du soleil", par: "Timelab", page: "EUTYBgYHkBc" },
  pavillon: { img: pavillon, sujet: "Pavillon en pierre", alt: "Pavillon en pierre avec un toit d'ardoise, en fin de journée", par: "Emy Nguyen", page: "lUDuRVe5RDA" },
  tour: { img: tour, sujet: "Immeuble d'habitation", alt: "Immeuble d'habitation de douze étages avec des balcons, en fin de journée", par: "Antoine Pouligny", page: "t_M2an3ySyQ" },
  balcons: { img: balcons, sujet: "Balcons fleuris", alt: "Balcons d'un immeuble avec des plantes et des stores", par: "Thomas Leblanc", page: "i1KTpwEzk6Q" },
  chantier: { img: chantier, sujet: "Échafaudage et fenêtres neuves", alt: "Deux fenêtres neuves posées derrière un échafaudage", par: "Jessy Smith", page: "McPfYQCpYfw" },
  plans: { img: plans, sujet: "Dessin sur un plan", alt: "Une main dessine sur un plan, à côté d'une règle d'architecte", par: "Daniel McCullough", page: "-FPFq_trr2Y" },
  fenetre: { img: fenetre, sujet: "Vieille fenêtre en bois", alt: "Vieille fenêtre en bois à la peinture écaillée", par: "Julian Hochgesang", page: "WCuQ9Mwf11Q" },
  isolation: { img: isolation, sujet: "Pièce en cours d'isolation", alt: "Pièce en travaux, avec de l'isolant dans les murs autour des fenêtres", par: "Olek Buzunov", page: "-na9wP3LxZw" },
  douche: { img: douche, sujet: "Douche avec barre d'appui", alt: "Douche carrelée avec une barre d'appui", par: "Lisa Anna", page: "GHIDBzOCtAU" },
  degrade: { img: degrade, sujet: "Pièce très abîmée", alt: "Pièce abandonnée, très abîmée, devant une fenêtre cassée", par: "Sebastian Herrmann", page: "E3BRYwXAxsk" },
  facade: { img: facade, sujet: "Immeuble parisien au soleil couchant", alt: "Façade et toits d'un immeuble parisien au soleil couchant", par: "Thomas K", page: "SsdXH3G_4p4" },
  porte: { img: porte, sujet: "Maison de ville à la porte rouge", alt: "Maison de ville blanche avec une porte rouge et un petit jardin", par: "Barthelemy de Mazenod", page: "sW1Yzq8bwbY" },
  maquette: { img: maquette, sujet: "Maquette blanche d'un quartier", alt: "Maquette blanche d'architecte représentant des maisons", par: "Filipp Romanovski", page: "pOlwrv3yxWI" },
  piece: { img: piece, sujet: "Pièce vide au parquet ancien", alt: "Pièce vide avec un parquet ancien et trois grandes fenêtres", par: "Christian Lue", page: "4YhNRgL59Fc" },
} as const;

export type NomPhoto = keyof typeof PHOTOS;
