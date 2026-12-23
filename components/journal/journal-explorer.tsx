"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { JournalMeta } from "@/lib/journal";
import styles from "./journal-explorer.module.css";

type Article = JournalMeta & { readingTime: number; content: string };

export function JournalExplorer({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(articles.map((article) => article.category)))];
  const filtered = useMemo(() => articles.filter((article) => {
    const matchesCategory = category === "All" || article.category === category;
    const haystack = `${article.title} ${article.excerpt} ${article.tags?.join(" ") ?? ""}`.toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase());
  }), [articles, category, query]);

  return (
    <>
      <div className={styles.controls}>
        <label>
          <span>Search</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles" />
        </label>
        <div className={styles.categories} aria-label="Filter by category">
          {categories.map((item) => (
            <button className={category === item ? styles.selected : ""} type="button" key={item} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
      </div>
      {filtered.length ? (
        <div className={styles.grid}>
          {filtered.map((article) => (
            <Link className={styles.entry} href={`/journal/${article.slug}`} key={article.slug}>
              <span className={styles.category}>{article.category}</span>
              <h2>{article.title}</h2>
              <p>{article.excerpt}</p>
              <div className={styles.meta}><time>{article.date}</time><span>{article.readingTime} min read</span></div>
            </Link>
          ))}
        </div>
      ) : <p className={styles.empty}>No articles match the current search.</p>}
    </>
  );
}
