import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "00. Template",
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
      "id": "connaissances",
      "text": "Connaissances",
      "level": 2
    }
  ],
});
