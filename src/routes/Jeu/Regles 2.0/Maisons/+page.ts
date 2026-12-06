import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Maisons",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [
    {
      "id": "arvens",
      "text": "Arvens",
      "level": 2
    },
    {
      "id": "runild",
      "text": "Runild",
      "level": 2
    },
    {
      "id": "scienctes---wip",
      "text": "Scienctes - WIP",
      "level": 2
    },
    {
      "id": "templis",
      "text": "Templis",
      "level": 2
    }
  ],
});
