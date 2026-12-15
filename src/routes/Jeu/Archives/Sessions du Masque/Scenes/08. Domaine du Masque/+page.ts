import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "08. Domaine du Masque",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [
    {
      "id": "description",
      "text": "Description",
      "level": 2
    },
    {
      "id": "introduction",
      "text": "Introduction",
      "level": 2
    },
    {
      "id": "phase-1---coeur-suspendu--masque",
      "text": "Phase 1 - Coeur suspendu + Masque",
      "level": 2
    },
    {
      "id": "phase-2---coeur-immerge",
      "text": "Phase 2 - Coeur immergé",
      "level": 2
    },
    {
      "id": "phase-3---coeur-en-surface",
      "text": "Phase 3 - Coeur en surface",
      "level": 2
    },
    {
      "id": "fin",
      "text": "Fin",
      "level": 2
    },
    {
      "id": "actions-des-joueurs",
      "text": "Actions des joueurs",
      "level": 2
    },
    {
      "id": "13-12-26",
      "text": "**13-12-26**",
      "level": 2
    }
  ],
});
