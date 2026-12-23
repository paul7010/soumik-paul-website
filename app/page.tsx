import Link from "next/link";
import Image from "next/image";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <section className="container">
        <div className={styles.hero}>
          <div>
            <span className="eyebrow">Professional profile</span>
            <h1>{profile.name}</h1>
            <p className={styles.position}>{profile.position}</p>
            <p className={styles.intro}>{profile.introduction}</p>
            <div className={styles.socialLinks} aria-label="Social profiles">
              {profile.linkedin.startsWith("[") ? null : (
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.5 8.2H3.2V21h3.3V8.2ZM4.85 3A1.93 1.93 0 1 0 4.85 6.86 1.93 1.93 0 0 0 4.85 3ZM21 13.55c0-3.86-2.06-5.66-4.81-5.66a4.16 4.16 0 0 0-3.78 2.08V8.2H9.08V21h3.33v-6.34c0-1.67.32-3.29 2.39-3.29 2.04 0 2.07 1.91 2.07 3.39V21H21v-7.45Z" />
                  </svg>
                </a>
              )}
              {profile.github.startsWith("[") ? null : (
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.6a9.5 9.5 0 0 0-3 18.51c.48.09.65-.2.65-.45v-1.72c-2.66.58-3.22-1.13-3.22-1.13-.43-1.1-1.06-1.39-1.06-1.39-.87-.59.07-.58.07-.58.96.07 1.47.99 1.47.99.85 1.46 2.24 1.04 2.79.79.09-.62.33-1.04.61-1.28-2.12-.24-4.35-1.06-4.35-4.72 0-1.04.37-1.9.99-2.56-.1-.24-.43-1.22.09-2.54 0 0 .81-.26 2.63.98A9.1 9.1 0 0 1 12 7.4c.81 0 1.61.11 2.37.32 1.82-1.24 2.62-.98 2.62-.98.52 1.32.19 2.3.1 2.54.61.67.98 1.52.98 2.56 0 3.67-2.23 4.47-4.36 4.71.34.29.65.87.65 1.76v2.61c0 .25.17.54.66.45A9.5 9.5 0 0 0 12 2.6Z" />
                  </svg>
                </a>
              )}
              {profile.email.startsWith("[") ? null : (
                <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 8.2L19.2 7H4.8l7.2 6.2ZM4 17h16V9l-7 6.02a1 1 0 0 1-1.3.01L4 9v8Z" />
                  </svg>
                </a>
              )}
            </div>
          </div>
          <div className={styles.portrait}>
            <Image
              src={profile.portrait}
              alt="Portrait of Soumik Paul"
              fill
              priority
              sizes="(max-width: 620px) 180px, (max-width: 900px) 220px, 260px"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      <section className="container section-border">
        <div className="section-heading">
          <div><span className="eyebrow">Professional overview</span><h2>Connected areas of interest</h2></div>
        </div>
        <div className={styles.dimensions}>
          {[
            ["Technology and Engineering", "A practical foundation in electronics, prototyping and technology systems."],
            ["Management and Strategy", "Interest in decisions, organisational design and long-term value creation."],
            ["Leadership and Entrepreneurship", "Experience coordinating people, initiatives and institutional programmes."],
            ["Business and Finance", "Financial modelling, planning and an interest in how organisations allocate resources."],
          ].map(([title, text]) => (
            <article className={styles.dimension} key={title}><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section className="container section section-border">
        <div className="section-heading">
          <div><span className="eyebrow">Selected experience</span><h2>Experience and responsibility</h2></div>
          <Link className="text-link" href="/experience">View experience</Link>
        </div>
        <div className={styles.experienceGrid}>
          {experiences.slice(0, 3).map((item) => (
            <article className={styles.experienceCard} key={`${item.organisation}-${item.role}`}>
              <span className={styles.meta}>{item.role}</span>
              <h3>{item.organisation}</h3>
              <p>{item.description}</p>
              <p>{item.period}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section section-border">
        <div className="section-heading">
          <div><span className="eyebrow">Selected work</span><h2>Projects and initiatives</h2></div>
          <Link className="text-link" href="/projects">View projects</Link>
        </div>
        <div className={styles.projectsGrid}>
          {projects.slice(0, 3).map((item) => (
            <Link className={styles.project} href={`/projects#${item.slug}`} key={item.slug}>
              <span className={styles.meta}>{item.category}</span>
              <h3>{item.title}</h3>
              <p>{item.overview}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section-border">
        <div className={styles.contact}>
          <div><span className="eyebrow">Professional correspondence</span><h2>Open to thoughtful conversations across technology, business and organisations.</h2></div>
          <Link className="text-link" href="/contact">Get in touch</Link>
        </div>
      </section>
    </>
  );
}
