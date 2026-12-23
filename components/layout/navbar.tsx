"use client";

import Link from "next/link";
import { useState } from "react";
import { navigation } from "@/data/navigation";
import styles from "./navbar.module.css";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <a className={styles.skip} href="#main-content">Skip to content</a>
      <nav className={`${styles.nav} container`} aria-label="Primary navigation">
        <Link className={styles.brand} href="/" aria-label="Soumik Paul home">
          Soumik Paul
        </Link>
        <button
          className={styles.menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="primary-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "Close" : "Menu"}</span>
        </button>
        <div id="primary-menu" className={`${styles.links} ${open ? styles.open : ""}`}>
          {navigation.map((item) => {
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
