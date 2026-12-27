import { getStoryPhoto } from "../lib/story-photo";

export default function StoryPhoto({ slug, category, detail = false }: { slug: string; category: string; detail?: boolean }) {
  const photo = getStoryPhoto(slug, category);
  if (!photo) return null;
  const license = photo.license.includes("creativecommons.org") ? photo.license : null;
  return <figure className={detail ? "story-photo detail-photo" : "story-photo"}>
    {/* Local photographs are resized before being added to the library. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={photo.src} alt={photo.title} loading={detail ? "eager" : "lazy"} />
    {detail && <figcaption>Illustrative photo · <a href={photo.source}>{photo.credit}</a> · {license ? <a href={license}>Creative Commons licence</a> : "Public domain"} · resized</figcaption>}
  </figure>;
}
