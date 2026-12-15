import type { PageLoad } from "./$types";

export const prerender = true;

export const load: PageLoad = () => ({
  pageTitle: "Gammoth",
  pageDescription: "",
  fullBleed: false,
  fullHeight: false,
  headings: [],
});
