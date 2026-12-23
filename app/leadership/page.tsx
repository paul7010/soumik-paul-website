import type { Metadata } from "next";
import Image from "next/image";
import { leadershipEntries } from "@/data/leadership";
import styles from "../editorial.module.css";

export const metadata: Metadata = { title: "Leadership", description: "Organisational leadership and initiative ownership." };

export default function LeadershipPage() {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.inner}>
          <h1>Soumik Paul’s leadership experience is defined by organisational responsibility, stakeholder engagement and execution.</h1>
          {leadershipEntries.map((entry) => (
            <article className={styles.entry} key={entry.organisation}>
              <span className={styles.meta}>{entry.role} · {entry.period}</span>
              <div className={styles.organizationHeading}>
                <Image
                  className={styles.organizationLogo}
                  src={entry.logo}
                  alt={entry.logoAlt}
                  width={160}
                  height={64}
                  unoptimized
                />
                <h2>{entry.organisation}</h2>
              </div>
              <p>{entry.context}</p>
              <ul>{entry.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
              <p><a href={`/leadership/${entry.slug}`}>Read more</a></p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
