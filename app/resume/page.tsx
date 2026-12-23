import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/profile";
import fs from "node:fs";
import path from "node:path";
import styles from "../editorial.module.css";

export const metadata: Metadata = { title: "Resume", description: "Resume and professional profile of Soumik Paul." };

export default function ResumePage() {
  const hasResume = fs.existsSync(path.join(process.cwd(), "public", "documents", "soumik-paul-resume.pdf"));
  return (
    <>
      <section className={styles.section}>
        <div className={styles.inner}>
          <h1>Soumik Paul’s professional profile and experience.</h1>
          {hasResume ? <p>The current PDF resume is available for download.</p> : <p>[ADD RESUME PDF — /public/documents/soumik-paul-resume.pdf]</p>}
          <div className={styles.linkRow}>
              {hasResume && <a href={profile.resumePath} download>Download PDF</a>}
              <Link href="/experience">View experience</Link>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              {profile.github.startsWith("[") ? null : <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
          </div>
        </div>
      </section>
    </>
  );
}
