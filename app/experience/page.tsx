import type { Metadata } from "next";
import Image from "next/image";
import { experiences } from "@/data/experience";
import styles from "../editorial.module.css";

export const metadata: Metadata = { title: "Experience", description: "Professional experience of Soumik Paul." };

export default function ExperiencePage() {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.inner}>
          <h1>Soumik Paul has professional experience across engineering and financial planning.</h1>
          {experiences.map((item) => (
            <article className={styles.entry} key={`${item.organisation}-${item.role}`}>
              <span className={styles.meta}>{item.role} · {item.period}</span>
              <div className={styles.entryHeading}>
                <h2>{item.organisation}</h2>
                {item.logo && (
                  <Image
                    className={styles.brandLogo}
                    src={item.logo}
                    alt={item.logoAlt ?? `${item.organisation} logo`}
                    width={160}
                    height={64}
                    unoptimized
                  />
                )}
              </div>
              <p>{item.description}</p>
              <ul>{item.initiatives.map((initiative) => <li key={initiative}>{initiative}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
