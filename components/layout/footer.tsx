import Link from "next/link";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <div>
          <Link className={styles.brand} href="/">Soumik Paul</Link>
          <p>Engineering, management and organisational leadership.</p>
        </div>
        <nav aria-label="Footer navigation" className={styles.links}>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <div className={styles.social}>
          {profile.linkedin !== "[ADD LINKEDIN URL]" && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          {profile.github !== "[ADD GITHUB URL]" && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
          {profile.email !== "[ADD PROFESSIONAL EMAIL]" && <a href={`mailto:${profile.email}`}>Email</a>}
        </div>
        <p className={styles.copyright}>© 2026 Soumik Paul</p>
      </div>
    </footer>
  );
}
