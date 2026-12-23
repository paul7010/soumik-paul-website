import Image from "next/image";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/profile";
import styles from "./page.module.css";

export default function Home() {
  return (
    <section className="container">
      <div className={styles.hero}>
        <div>
          <h1>{profile.name}</h1>
          <p className={styles.position}>
            Electronics &amp; Communication Engineering student at Vellore Institute of Technology - AP
          </p>
          <p className={styles.intro}>
            Interested in technology, business and leadership.
          </p>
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
  );
}
