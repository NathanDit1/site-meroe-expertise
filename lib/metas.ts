import type { Metadata } from "next";

/** Titres et descriptions pour Google, communs aux trois propositions. */
export const METAS = {
  aides: {
    title: "Les aides à la rénovation",
    description: "Quatre aides de l'État pour rénover un logement ou un immeuble : à qui elles s'adressent, combien elles paient, et comment les demander.",
    alternates: { canonical: "/aides" },
  },
  contact: {
    title: "Nous contacter",
    description: "Décrivez votre logement ou votre immeuble en Île-de-France. On vous dit si une aide est possible.",
    alternates: { canonical: "/contact" },
  },
  etudes: {
    title: "Audit énergétique, DPE collectif, DTG et plan pluriannuel",
    description: "À quoi sert chaque étude avant une rénovation, qui doit la faire et ce qu'elle vous apporte.",
    alternates: { canonical: "/etudes" },
  },
  quiSommesNous: {
    title: "Qui sommes-nous",
    description: "Un architecte et des spécialistes de l'énergie réunis pour accompagner les rénovations aidées en Île-de-France.",
    alternates: { canonical: "/qui-sommes-nous" },
  },
  mentions: {
    title: "Mentions légales et données personnelles",
    description: "Éditeur, hébergeur et traitement des données du site Meroé Expertise.",
    alternates: { canonical: "/mentions-legales" },
  },
  coproprietes: {
    title: "Rénovation de copropriété et AMO en Île-de-France",
    description: "Études obligatoires, aide MaPrimeRénov' Copropriété et préparation du vote : l'accompagnement des conseils syndicaux et des syndics en Île-de-France.",
    alternates: { canonical: "/coproprietes" },
  },
  particuliers: {
    title: "Rénover son logement avec MaPrimeRénov'",
    description: "Estimez votre aide et suivez les étapes d'une rénovation d'ampleur en Île-de-France, avec un accompagnateur qui monte le dossier.",
    alternates: { canonical: "/particuliers" },
  },
} satisfies Record<string, Metadata>;
