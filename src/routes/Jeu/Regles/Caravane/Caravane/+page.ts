import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Caravane",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [
    {
      "id": "la-porte",
      "text": "La porte",
      "level": 2
    },
    {
      "id": "explorer",
      "text": "Explorer",
      "level": 2
    },
    {
      "id": "etages",
      "text": "Étages",
      "level": 3
    },
    {
      "id": "raccourcis",
      "text": "Raccourcis",
      "level": 3
    },
    {
      "id": "secrets-et-tresors",
      "text": "Secrets et trésors",
      "level": 3
    },
    {
      "id": "salles-non-conquises",
      "text": "Salles non conquises",
      "level": 3
    },
    {
      "id": "conquerir-une-salle",
      "text": "Conquérir une salle",
      "level": 2
    },
    {
      "id": "emprise-des-tenebres",
      "text": "Emprise des ténèbres",
      "level": 2
    },
    {
      "id": "avancee",
      "text": "Avancée",
      "level": 3
    },
    {
      "id": "salle-reprise",
      "text": "Salle reprise",
      "level": 3
    },
    {
      "id": "protection",
      "text": "Protection",
      "level": 3
    },
    {
      "id": "repousser-les-tenebres",
      "text": "Repousser les ténèbres",
      "level": 3
    },
    {
      "id": "amenagements",
      "text": "Aménagements",
      "level": 2
    },
    {
      "id": "place-et-cout",
      "text": "Place et coût",
      "level": 3
    },
    {
      "id": "liste",
      "text": "Liste",
      "level": 3
    },
    {
      "id": "compagnons",
      "text": "Compagnons",
      "level": 2
    },
    {
      "id": "guide-mj",
      "text": "Guide MJ",
      "level": 2
    }
  ],
});
