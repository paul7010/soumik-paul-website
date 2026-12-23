"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/navigation";
import styles from "./navbar.module.css";

type NavigationLinksProps = {
  open: boolean;
  onNavigate: () => void;
  pathname: string | null;
};

function NavigationLinks({ open, onNavigate, pathname }: NavigationLinksProps) {
  return (
    <div id="primary-menu" className={`${styles.links} ${open ? styles.open : ""}`}>
      {navigation.map((item) => {
        const active =
          pathname !== null &&
          (item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`));

        return (
          <Link
            key={item.href}
            href={item.href}
            className={active ? styles.active : undefined}
            aria-current={active ? "page" : undefined}
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}

function ActiveNavigationLinks({
  open,
  onNavigate,
}: Omit<NavigationLinksProps, "pathname">) {
  const pathname = usePathname();
  return <NavigationLinks open={open} onNavigate={onNavigate} pathname={pathname} />;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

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
        <Suspense fallback={<NavigationLinks open={open} onNavigate={closeMenu} pathname={null} />}>
          <ActiveNavigationLinks open={open} onNavigate={closeMenu} />
        </Suspense>
      </nav>
    </header>
  );
}
