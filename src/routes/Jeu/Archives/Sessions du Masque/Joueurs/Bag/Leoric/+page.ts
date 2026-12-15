import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Léoric",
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
    },
    {
      "id": "invocations",
      "text": "Invocations",
      "level": 2
    },
    {
      "id": "items",
      "text": "Items",
      "level": 2
    }
  ],
});
