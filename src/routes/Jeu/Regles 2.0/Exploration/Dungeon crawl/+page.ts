import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Dungeon crawl",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [
    {
      "id": "salles",
      "text": "Salles",
      "level": 2
    },
    {
      "id": "combat",
      "text": "Combat",
      "level": 3
    },
    {
      "id": "temps",
      "text": "Temps",
      "level": 2
    },
    {
      "id": "energie",
      "text": "Énergie",
      "level": 3
    },
    {
      "id": "actions-de-donjon",
      "text": "Actions de donjon",
      "level": 2
    },
    {
      "id": "clocks",
      "text": "Clocks",
      "level": 2
    },
    {
      "id": "clocks-courantes",
      "text": "Clocks courantes",
      "level": 3
    },
    {
      "id": "obscurite",
      "text": "Obscurité",
      "level": 2
    },
    {
      "id": "guide-mj",
      "text": "Guide MJ",
      "level": 2
    }
  ],
});
