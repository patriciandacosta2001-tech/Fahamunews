import { getArticles } from "../../lib/articles";

export const dynamic = "force-dynamic";
const escapeXml = (value: string) => value.replace(/[<>&"']/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[c] ?? c));

export async function GET(request: Request) {
  const origin = new URL(request.url).origin;
  const articles = await getArticles();
  const items = articles.map(({ slug, entry }) => {
    const url = `${origin}/articles/${encodeURIComponent(slug)}`;
    const date = entry.date ? new Date(entry.date + "T12:00:00Z").toUTCString() : "";
    return `<item><title>${escapeXml(entry.title)}</title><link>${escapeXml(url)}</link><guid>${escapeXml(url)}</guid><description>${escapeXml(entry.summary)}</description>${date ? `<pubDate>${date}</pubDate>` : ""}</item>`;
  }).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Fahamu News</title><link>${escapeXml(origin)}</link><description>African perspectives and news explainers</description>${items}</channel></rss>`, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
