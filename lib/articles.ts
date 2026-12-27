import published from "./published-articles.json";
import Markdoc from "@markdoc/markdoc";
type Article = { title: string; summary: string; category: string; date: string | null; author: string; body: string };
const articles: Record<string, Article> = published;
export const reader = { collections: { articles: {
  list: async () => Object.keys(articles),
  read: async (slug: string) => {
    const article = Object.prototype.hasOwnProperty.call(articles, slug) ? articles[slug] : null;
    return article ? { ...article, content: async () => ({ node: Markdoc.parse(article.body) }) } : null;
  },
} } };
export async function getArticles() {
  return Object.entries(articles).map(([slug, entry]) => ({ slug, entry }))
    .sort((a,b) => (b.entry.date || "").localeCompare(a.entry.date || ""));
}
