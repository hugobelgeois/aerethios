import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Urzok",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [
    {
      "id": "personnage",
      "text": "Personnage",
      "level": 2
    },
    {
      "id": "competences",
      "text": "Compétences",
      "level": 3
    },
    {
      "id": "inventaire",
      "text": "Inventaire",
      "level": 2
    },
    {
      "id": "banque",
      "text": "Banque",
      "level": 3
    },
    {
      "id": "notes",
      "text": "Notes",
      "level": 2
    },
    {
      "id": "etape-0--inspiration",
      "text": "Étape 0 : Inspiration",
      "level": 3
    },
    {
      "id": "etape-1--identite",
      "text": "Étape 1 : Identité",
      "level": 3
    },
    {
      "id": "etape-2--relations",
      "text": "Étape 2 : Relations",
      "level": 3
    },
    {
      "id": "etape-3--monde",
      "text": "Étape 3 : Monde",
      "level": 3
    },
    {
      "id": "etape-4--intrigues",
      "text": "Étape 4 : Intrigues",
      "level": 3
    }
  ],
});
