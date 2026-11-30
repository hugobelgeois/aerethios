import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Commerçant",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [
    {
      "id": "fonctionnement",
      "text": "Fonctionnement",
      "level": 2
    },
    {
      "id": "une-offre",
      "text": "Une offre",
      "level": 3
    },
    {
      "id": "categories-de-biens",
      "text": "Catégories de biens",
      "level": 2
    },
    {
      "id": "main-dœuvre",
      "text": "Main-d'œuvre",
      "level": 2
    },
    {
      "id": "transports",
      "text": "Transports",
      "level": 2
    },
    {
      "id": "complications",
      "text": "Complications",
      "level": 2
    },
    {
      "id": "reseau",
      "text": "Réseau",
      "level": 2
    },
    {
      "id": "reputation",
      "text": "Réputation",
      "level": 2
    },
    {
      "id": "depenses-supplementaires",
      "text": "Dépenses supplémentaires",
      "level": 2
    },
    {
      "id": "paiements-reguliers",
      "text": "Paiements réguliers",
      "level": 3
    },
    {
      "id": "ponctuelles",
      "text": "Ponctuelles",
      "level": 3
    },
    {
      "id": "guide-mj",
      "text": "Guide MJ",
      "level": 2
    }
  ],
});
