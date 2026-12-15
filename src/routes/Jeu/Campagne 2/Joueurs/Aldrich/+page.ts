import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Aldrich",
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
      "id": "histoire",
      "text": "Histoire",
      "level": 3
    },
    {
      "id": "etape-0--inspiration",
      "text": "Étape 0 : Inspiration",
      "level": 3
    }
  ],
});
