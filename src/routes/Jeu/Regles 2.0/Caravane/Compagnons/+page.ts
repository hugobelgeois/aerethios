import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Compagnons",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [
    {
      "id": "jouer-un-compagnon",
      "text": "Jouer un compagnon",
      "level": 2
    },
    {
      "id": "introduire-un-compagnon",
      "text": "Introduire un compagnon",
      "level": 2
    }
  ],
});
