import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getJournalArticle, getJournalArticles } from "@/lib/journal";

export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      tags: article.tags,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) notFound();
  const related = getJournalArticles().filter((item) => item.slug !== slug && item.category === article.category).slice(0, 3);

  return (
    <article>
      <header className="page-hero">
        <div className="container narrow">
          <Link className="text-link" href="/journal">← Back to Journal</Link>
          <p className="eyebrow" style={{ marginTop: 28 }}>{article.category}</p>
          <h1>{article.title}</h1>
          <p>{article.excerpt}</p>
          <p style={{ marginTop: 18, fontSize: 13 }}><time>{article.date}</time> · {article.readingTime} min read</p>
        </div>
      </header>
      <div className="container narrow section">
        <div className="article-copy"><MDXRemote source={article.content} /></div>
        {related.length > 0 && (
          <aside style={{ borderTop: "1px solid var(--border)", marginTop: 64, paddingTop: 32 }}>
            <span className="eyebrow">Related articles</span>
            {related.map((item) => <p key={item.slug}><Link className="text-link" href={`/journal/${item.slug}`}>{item.title}</Link></p>)}
          </aside>
        )}
      </div>
    </article>
  );
}
