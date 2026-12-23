import Link from "next/link";
import Image from "next/image";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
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
                  <FaLinkedin aria-hidden="true" />
                </a>
              )}
              {profile.github.startsWith("[") ? null : (
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
                  <FaGithub aria-hidden="true" />
                </a>
              )}
              {profile.email.startsWith("[") ? null : (
                <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
                  <FaEnvelope aria-hidden="true" />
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
