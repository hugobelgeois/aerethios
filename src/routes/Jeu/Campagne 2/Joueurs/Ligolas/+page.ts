import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Ligolas",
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
      "id": "maison-guildes-et-organisations",
      "text": "Maison, Guildes et Organisations",
      "level": 3
    },
    {
      "id": "relations",
      "text": "Relations",
      "level": 3
    }
  ],
});
