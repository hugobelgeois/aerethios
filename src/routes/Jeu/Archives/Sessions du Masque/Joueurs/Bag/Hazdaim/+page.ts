import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Hazdaim",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [
    {
      "id": "armes",
      "text": "Armes",
      "level": 2
    },
    {
      "id": "armures",
      "text": "Armures",
      "level": 2
    }
  ],
});
