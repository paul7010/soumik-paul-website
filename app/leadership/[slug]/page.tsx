import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { leadershipEntries } from "@/data/leadership";
import styles from "../profile.module.css";

export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return leadershipEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = leadershipEntries.find((item) => item.slug === slug);
  if (!entry) return { title: "Leadership profile not found" };
  return {
    title: entry.organisation,
    description: `${entry.role} at ${entry.organisation}.`,
  };
}

export default async function LeadershipProfilePage({ params }: Props) {
  const { slug } = await params;
  const entry = leadershipEntries.find((item) => item.slug === slug);
  if (!entry) notFound();

  return (
    <article>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <div className="container">
          <Link href="/about">About</Link>
          <span aria-hidden="true">›</span>
          <Link href="/leadership">Leadership</Link>
          <span aria-hidden="true">›</span>
          <span>{entry.organisation}</span>
        </div>
      </nav>

      <header className={styles.profileHero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.logoFrame}>
            <Image
              src={entry.logo}
              alt={entry.logoAlt}
              width={280}
              height={200}
              unoptimized
            />
          </div>
          <div className={styles.identity}>
            <h1>{entry.organisation}</h1>
            <p>{entry.role}{entry.period.startsWith("[") ? "" : `, ${entry.period}`}</p>
          </div>
        </div>
      </header>

      <section className={styles.statement}>
        <div className="container">
          <h2>
            {entry.organisation} — {entry.role}
          </h2>
          {entry.biography.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <div className={styles.contentGrid}>
            <div>
              <h3>Responsibilities</h3>
              <ul>
                {entry.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Context and metrics</h3>
              <ul>
                {entry.metrics.map((metric) => (
                  <li key={metric}>{metric}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Lessons and reflection</h3>
              {entry.reflection.length > 0 ? (
                <ul>
                  {entry.reflection.map((lesson) => (
                    <li key={lesson}>{lesson}</li>
                  ))}
                </ul>
              ) : (
                <p>
                  <span className="placeholder">[ADD FIRST-PERSON LESSONS AFTER VERIFICATION]</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
