"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { DiamondLogo, HamburgerIcon } from "@/components/icons";
import styles from "./Header.module.css";

interface HeaderProps {
  visible?: boolean;
  currentPath?: string;
}

export function Header({ visible = true, currentPath }: HeaderProps) {
  const [isNavHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  // Close menu on click outside
  useEffect(() => {
    if (!menuOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [menuOpen]);

  return (
    <header
      className={`${styles.header}${visible ? "" : ` ${styles.headerHidden}`}`}
    >
      <style>{`
        .mobileMenu {
          display: none;
          position: fixed;
          top: 3.5rem;
          right: 1.25rem;
          background: var(--col-black);
          border: 1px solid var(--about-border);
          padding: 1rem 1.5rem;
          z-index: 300;
          flex-direction: column;
          gap: 0.75rem;
        }
        .mobileMenu.is-open { display: flex; }
        .mobileMenu a {
          color: var(--col-white);
          font-family: var(--font-space-mono);
          font-size: max(14px, 0.875rem);
          letter-spacing: 0.04em;
          text-decoration: none;
          opacity: 0.6;
          transition: opacity 0.2s;
          padding: 0.5rem 0;
          min-height: 44px;
          display: flex;
          align-items: center;
        }
        .mobileMenu a:hover,
        .mobileMenu a:focus-visible { opacity: 1; }
        .mobileMenu a:focus-visible {
          outline: 1px solid var(--col-blue);
          outline-offset: 4px;
        }
        @media screen and (min-width: 981px) {
          .mobileMenu { display: none !important; }
        }
      `}</style>

      <div className={styles.inner}>
        <nav
          className={`${styles.nav} ${styles.navLeft}${isNavHidden ? ` ${styles.navHidden}` : ""}`}
        >
          <Link
            href="/projects"
            className={`${styles.link}${currentPath === "/projects" ? ` ${styles.linkCurrent}` : ""}`}
          >
            PROJECTS
          </Link>
          <Link
            href="/about"
            className={`${styles.link}${currentPath === "/about" ? ` ${styles.linkCurrent}` : ""}`}
          >
            ABOUT
          </Link>
        </nav>

        <Link href="/" className={styles.logo} aria-label="Home">
          <DiamondLogo />
        </Link>

        <nav
          className={`${styles.nav} ${styles.navRight}${isNavHidden ? ` ${styles.navHidden}` : ""}`}
        >
          <Link
            href="/playground"
            className={`${styles.link}${currentPath === "/playground" ? ` ${styles.linkCurrent}` : ""}`}
          >
            PLAYGROUND
          </Link>
          <Link
            href="/contact"
            className={`${styles.link}${currentPath === "/contact" ? ` ${styles.linkCurrent}` : ""}`}
          >
            CONTACT
          </Link>
        </nav>

        {/* Mobile menu button */}
        <div ref={menuRef}>
          <button
            className={styles.menuButton}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            style={{ minWidth: 44, minHeight: 44, display: "none" }}
          >
            <HamburgerIcon />
          </button>

          <div className={`mobileMenu${menuOpen ? " is-open" : ""}`} role="navigation" aria-label="Mobile navigation">
            <Link href="/projects" onClick={() => setMenuOpen(false)}>PROJECTS</Link>
            <Link href="/about" onClick={() => setMenuOpen(false)}>ABOUT</Link>
            <Link href="/playground" onClick={() => setMenuOpen(false)}>PLAYGROUND</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)}>CONTACT</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
