import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type JournalMeta = {
  title: string;
  slug: string;
  date: string;
  updatedDate?: string;
  category: string;
  excerpt: string;
  tags?: string[];
  featuredImage?: string;
  published: boolean;
  featured?: boolean;
};

const directory = path.join(process.cwd(), "content", "journal");

export function getJournalArticles() {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"))
    .map((file) => {
      const source = fs.readFileSync(path.join(directory, file), "utf8");
      const { data, content } = matter(source);
      const words = content.trim().split(/\s+/).filter(Boolean).length;
      return {
        ...data,
        readingTime: Math.max(1, Math.ceil(words / 220)),
        content,
      } as JournalMeta & { readingTime: number; content: string };
    })
    .filter((article) => article.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getJournalArticle(slug: string) {
  return getJournalArticles().find((article) => article.slug === slug);
}
