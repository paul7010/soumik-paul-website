import type { Metadata } from "next";
import { projects } from "@/data/projects";
import styles from "../editorial.module.css";

export const metadata: Metadata = { title: "Projects", description: "Selected technology, business and organisational projects." };

export default function ProjectsPage() {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.inner}>
          <h1>Soumik Paul’s work spans applied technology, entrepreneurship and organisational initiatives.</h1>
          {projects.map((project) => (
            <article className={styles.entry} id={project.slug} key={project.slug}>
              <span className={styles.meta}>{project.category} · {project.date}</span>
              <h2>{project.title}</h2>
              <p>{project.overview}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
