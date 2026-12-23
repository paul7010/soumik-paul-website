import type { Metadata } from "next";
import { JournalExplorer } from "@/components/journal/journal-explorer";
import { getJournalArticles } from "@/lib/journal";
import styles from "../editorial.module.css";

export const metadata: Metadata = { title: "Journal", description: "Writing on management, leadership, technology and professional life." };

export default function JournalPage() {
  const articles = getJournalArticles();
  return (
    <>
      <section className={styles.section}>
        <div className={styles.inner}>
          <h1>Notes on leadership, business, technology and professional life.</h1>
          {articles.length ? <JournalExplorer articles={articles} /> : (
            <>
            <p>No articles are published yet.</p>
            <p><span className="placeholder">[ADD THE FIRST JOURNAL ARTICLE]</span></p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
