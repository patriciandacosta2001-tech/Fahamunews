import Link from "next/link";
import StoryPhoto from "./StoryPhoto";
type Article = { slug: string; entry: { title: string; summary: string; category: string; date: string | null; author: string } };
export default function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
 const { entry, slug } = article;
 return <article className={featured ? "story featured" : "story"}>
   <StoryPhoto slug={slug} category={entry.category} />
   <div className="story-copy"><div className="meta"><span>{entry.category}</span><span>{entry.date}</span></div>
   <h2><Link href={"/articles/" + slug}>{entry.title}</Link></h2>
   <p>{entry.summary}</p><Link className="read-more" href={"/articles/" + slug}>Read story <span aria-hidden="true">↗</span></Link></div>
 </article>;
}
