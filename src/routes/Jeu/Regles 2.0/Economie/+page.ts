import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Economie",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [
    {
      "id": "pieces",
      "text": "Pièces",
      "level": 2
    },
    {
      "id": "ce-que-vaut-une-piece",
      "text": "Ce que vaut une pièce",
      "level": 3
    },
    {
      "id": "revenus",
      "text": "Revenus",
      "level": 3
    },
    {
      "id": "prix-de-reference",
      "text": "Prix de référence",
      "level": 3
    },
    {
      "id": "hotel-de-ville",
      "text": "Hôtel de ville",
      "level": 2
    },
    {
      "id": "runild",
      "text": "Runild",
      "level": 2
    },
    {
      "id": "commerce",
      "text": "Commerce",
      "level": 2
    },
    {
      "id": "acheter-et-vendre",
      "text": "Acheter et vendre",
      "level": 3
    },
    {
      "id": "marchander",
      "text": "Marchander",
      "level": 3
    },
    {
      "id": "offre-et-demande",
      "text": "Offre et demande",
      "level": 3
    },
    {
      "id": "approvisionnement",
      "text": "Approvisionnement",
      "level": 2
    },
    {
      "id": "disponibilite",
      "text": "Disponibilité",
      "level": 3
    },
    {
      "id": "commander",
      "text": "Commander",
      "level": 3
    },
    {
      "id": "guide-mj",
      "text": "Guide MJ",
      "level": 2
    }
  ],
});
