import type { Metadata } from "next";
import { projects } from "@/data/projects";
import styles from "../editorial.module.css";

export const metadata: Metadata = { title: "Projects", description: "Selected technology, business and organisational projects." };

export default function ProjectsPage() {
  const documentedProjects = projects.filter((project) =>
    !project.problem.startsWith("[") &&
    !project.approach.startsWith("[") &&
    !project.outcomes.startsWith("[")
  );

  return (
    <>
      <section className={styles.section}>
        <div className={styles.inner}>
          <h1>Soumik Paul’s work spans applied technology, entrepreneurship and organisational initiatives.</h1>
          {documentedProjects.map((project) => (
            <article className={styles.entry} id={project.slug} key={project.slug}>
              <span className={styles.meta}>
                {project.category}{project.date.startsWith("[") ? "" : ` · ${project.date}`}
              </span>
              <h2>{project.title}</h2>
              <p>{project.overview}</p>
              {project.technologies && <p><strong>Technologies:</strong> {project.technologies}</p>}
              <p><strong>Context:</strong> {project.problem}</p>
              <p><strong>Approach:</strong> {project.approach}</p>
              <p><strong>Outcome:</strong> {project.outcomes}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
