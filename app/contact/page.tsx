import type { Metadata } from "next";
import { profile } from "@/data/profile";
import styles from "../editorial.module.css";

export const metadata: Metadata = { title: "Contact", description: "Professional contact information for Soumik Paul." };

export default function ContactPage() {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.inner}>
          <h1>Professional opportunities, research and collaboration.</h1>
          <p>For considered conversations concerning technology, business, organisations and leadership, contact Soumik Paul directly.</p>
          <div className={styles.linkRow}>
            {profile.email.startsWith("[") ? <span>{profile.email}</span> : <a href={`mailto:${profile.email}`}>Email</a>}
            {profile.linkedin.startsWith("[") ? <span>{profile.linkedin}</span> : <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {profile.github.startsWith("[") ? <span>{profile.github}</span> : <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
          </div>
        </div>
      </section>
    </>
  );
}
