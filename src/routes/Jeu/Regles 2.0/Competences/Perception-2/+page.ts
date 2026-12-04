import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Perception-2",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [
    {
      "id": "principales",
      "text": "Principales",
      "level": 2
    },
    {
      "id": "secondaires",
      "text": "Secondaires",
      "level": 2
    },
    {
      "id": "metier",
      "text": "Métier",
      "level": 3
    },
    {
      "id": "finales",
      "text": "Finales",
      "level": 2
    }
  ],
});
