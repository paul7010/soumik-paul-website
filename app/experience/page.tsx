import type { Metadata } from "next";
import { experiences } from "@/data/experience";
import styles from "../editorial.module.css";

export const metadata: Metadata = { title: "Experience", description: "Professional and organisational experience of Soumik Paul." };

export default function ExperiencePage() {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.inner}>
          <h1>Soumik Paul has experience across technology, entrepreneurship and organisational leadership.</h1>
          {experiences.map((item) => (
            <article className={styles.entry} key={`${item.organisation}-${item.role}`}>
              <span className={styles.meta}>{item.role} · {item.period}</span>
              <h2>{item.organisation}</h2>
              <p>{item.description}</p>
              <ul>{item.initiatives.map((initiative) => <li key={initiative}>{initiative}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
