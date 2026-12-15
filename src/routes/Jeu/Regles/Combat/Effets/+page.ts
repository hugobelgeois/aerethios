import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Effets",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [
    {
      "id": "effets-elementaires",
      "text": "Effets élémentaires",
      "level": 2
    },
    {
      "id": "effets-physiques",
      "text": "Effets physiques",
      "level": 2
    },
    {
      "id": "precisions",
      "text": "Précisions",
      "level": 2
    },
    {
      "id": "appliquer-un-effet",
      "text": "Appliquer un effet",
      "level": 2
    },
    {
      "id": "magie",
      "text": "Magie",
      "level": 3
    },
    {
      "id": "huiles",
      "text": "Huiles",
      "level": 3
    },
    {
      "id": "capacites",
      "text": "Capacités",
      "level": 3
    },
    {
      "id": "cumuler-les-effets",
      "text": "Cumuler les effets",
      "level": 2
    },
    {
      "id": "retirer-un-effet",
      "text": "Retirer un effet",
      "level": 2
    }
  ],
});
