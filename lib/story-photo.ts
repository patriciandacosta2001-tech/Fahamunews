import photos from "./story-photos.json";

type StoryPhoto = { src: string; credit: string; source: string; license: string; title: string };
const library: Record<string, StoryPhoto> = photos;
const fallback: Record<string, string> = {
  World: "ethiopia-eurobond-exchange-creditor-approval",
  Politics: "senegal-tax-code-committee-vote",
  Culture: "a-library-of-tomorrows-sounds",
  Technology: "the-tiny-satellites-mapping-city-heat",
  Environment: "east-africa-rainy-season-regional-readiness",
  Sport: "mamelodi-sundowns-intercontinental-cup-final",
  Health: "drc-ebola-healthcare-access-security",
};
export function getStoryPhoto(slug: string, category: string) {
  return library[slug] ?? library[fallback[category] ?? fallback.World];
}
