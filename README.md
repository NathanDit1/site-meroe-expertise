# Site Meroé Expertise

Deux propositions de maquette, construites directement sur la base du futur site : Next.js 16, TypeScript, Tailwind 4.

| | Adresse | Idée | Fichiers |
| --- | --- | --- | --- |
| Proposition 1 | `/` | Le plan d'architecte : dessins en coupe et fil rouge du dossier | `app/(p1)`, `components/p1` |
| Proposition 2 | `/v2` | La lettre du DPE : grandes photos et choix de la classe dès l'accueil | `app/v2`, `components/p2` |

Le sélecteur en bas de l'écran passe de l'une à l'autre sans changer de page. Textes, montants, calculs et formulaire sont communs.

## Voir le site sur son ordinateur

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée. Autres commandes : `npm test` (calculs et formulaire), `npm run lint`, `npm run build`.

## Où changer quoi

| Quoi | Fichier |
| --- | --- |
| Montants, taux et plafonds d'aides | `lib/bareme.ts`, puis `npm test` |
| Textes des quatre aides | `lib/aides.ts` |
| Étapes du fil rouge | `lib/etapes.ts` |
| Téléphone, e-mail, structure agréée, agrément | `lib/site.ts` |
| Couleurs et tailles | `app/globals.css` |
| Titres et descriptions pour Google | `lib/metas.ts` |
| Effet de chaque lettre du DPE (proposition 2) | `lib/classes.ts` |
| Photos et crédits | `lib/photos.ts` et le dossier `photos` |
| Dessins de la maison et de l'immeuble (proposition 1) | `components/p1/Coupe.tsx` |

## Garder une seule proposition

- **La 1** : supprimer `app/v2`, `components/p2` et `lib/classes.ts`.
- **La 2** : supprimer `app/(p1)` et `components/p1`, renommer `app/v2` en `app/(site)`, retirer `/v2` des liens, puis faire pointer `app/not-found.tsx` vers `components/p2`.
- **Dans les deux cas** : supprimer `components/Comparer.tsx` et sa ligne dans `app/layout.tsx`.

## Le code couleur de la proposition 1

Celui des plans de rénovation : noir pour l'existant, jaune pour ce qu'on enlève, rouge pour ce qu'on ajoute. Le rouge sert aussi aux boutons. Un surlignage jaune « À confirmer » marque une information qui manque.

## Avant la mise en ligne

Tant que `NEXT_PUBLIC_EN_LIGNE` n'est pas à `1`, Google ne doit pas référencer le site et les repères jaunes s'affichent. Avec `1`, la compilation s'arrête s'il manque le téléphone, l'e-mail, la structure agréée ou son numéro.

- [ ] Remplir `lib/site.ts` et les mentions légales (`Mentions` dans `components/Commun.tsx`)
- [ ] Faire relire les textes et les règles d'aides par la structure agréée
- [ ] Recontrôler sur le site de l'Anah : plafonds de revenus 2027, taux 2027, fin de l'aide « par geste », règle sur le gaz et le fioul
- [ ] Recontrôler le calendrier d'interdiction de location : un projet de loi était en discussion fin 2026
- [ ] Faire confirmer la qualification de DIA Expert pour l'audit énergétique
- [ ] Vérifier la mention France Rénov' avec la charte officielle
- [ ] Relier le formulaire (`.env.example`) et ajouter une protection anti-robots, comme sur le site DIA Expert
- [ ] Ajouter les données structurées pour Google, la mesure d'audience et le bandeau de consentement si besoin
- [ ] Remplacer le logo provisoire, ajouter l'équipe, et remplacer les photos Unsplash par de vrais chantiers
