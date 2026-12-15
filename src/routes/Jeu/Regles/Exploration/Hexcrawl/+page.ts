import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Hexcrawl",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [
    {
      "id": "les-2-cartes",
      "text": "Les 2 cartes",
      "level": 2
    },
    {
      "id": "decouverte",
      "text": "Découverte",
      "level": 2
    },
    {
      "id": "voyage-rapide-carte-regionale",
      "text": "Voyage rapide (carte régionale)",
      "level": 2
    },
    {
      "id": "exploration-carte-locale",
      "text": "Exploration (carte locale)",
      "level": 2
    },
    {
      "id": "terrain",
      "text": "Terrain",
      "level": 3
    },
    {
      "id": "energie",
      "text": "Énergie",
      "level": 3
    },
    {
      "id": "elevation",
      "text": "Élévation",
      "level": 3
    },
    {
      "id": "vision-et-elevation",
      "text": "Vision et élévation",
      "level": 3
    },
    {
      "id": "nuit-blanche",
      "text": "Nuit blanche",
      "level": 3
    }
  ],
});
