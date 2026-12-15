import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Goss Harag",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [],
});
