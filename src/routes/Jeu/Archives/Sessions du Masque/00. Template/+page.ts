import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "00. Template",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [
    {
      "id": "details",
      "text": "Détails",
      "level": 2
    },
    {
      "id": "notes",
      "text": "Notes",
      "level": 2
    },
    {
      "id": "scenario",
      "text": "Scénario",
      "level": 2
    },
    {
      "id": "1-accroche",
      "text": "1) Accroche",
      "level": 3
    },
    {
      "id": "2",
      "text": "2)",
      "level": 3
    },
    {
      "id": "3",
      "text": "3)",
      "level": 3
    },
    {
      "id": "4",
      "text": "4)",
      "level": 3
    },
    {
      "id": "5",
      "text": "5)",
      "level": 3
    },
    {
      "id": "6",
      "text": "6)",
      "level": 3
    },
    {
      "id": "7",
      "text": "7)",
      "level": 3
    },
    {
      "id": "8-resolution-de-laccroche-boss-final",
      "text": "8) Résolution de l'accroche (boss final?)",
      "level": 3
    },
    {
      "id": "joueurs",
      "text": "Joueurs",
      "level": 2
    }
  ],
});
