"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT_CONFIG } from "@/data/contact";
import { SITE_META } from "@/data/profile";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/expertise", label: "Expertise" },
  { href: "/experience", label: "Experience" },
  { href: "/playground", label: "Playground" },
  { href: "/resume", label: "Resume" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`${styles.header} no-print`}>
      <div className="scroll-progress-bar" aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="Krish Patel Home">
          <span className={styles.brandMark} aria-hidden="true" />
          <span className={styles.brandText}>{SITE_META.brand}</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} nav-link-underline`}
                data-active={active}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.actions}>
          <Link
            href="/contact"
            className={`btn btn--primary ${styles.ctaBtn}`}
            aria-current={isActive("/contact") ? "page" : undefined}
          >
            <span>Contact</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M2.5 11.5L11.5 2.5M11.5 2.5H4.5M11.5 2.5V9.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={`${styles.bar} ${menuOpen ? styles.barTopOpen : ""}`} />
            <span className={`${styles.bar} ${menuOpen ? styles.barBottomOpen : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`${styles.mobileDrawer} ${menuOpen ? styles.mobileDrawerOpen : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className={`container ${styles.mobileDrawerInner}`}>
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            Navigation
          </p>
          <nav className={styles.mobileLinks} aria-label="Mobile Navigation">
            <Link
              href="/"
              className={styles.mobileLink}
              data-active={pathname === "/"}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <span className={styles.mobileIndex}>00</span>
              <span>Home</span>
            </Link>
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                className={styles.mobileLink}
                data-active={isActive(item.href)}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
              >
                <span className={styles.mobileIndex}>0{idx + 1}</span>
                <span>{item.label}</span>
              </Link>
            ))}
            <Link
              href="/contact"
              className={styles.mobileLink}
              data-active={isActive("/contact")}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <span className={styles.mobileIndex}>07</span>
              <span>Contact</span>
            </Link>
          </nav>

          <div className={styles.mobileMeta}>
            <span className="badge badge--lime">{CONTACT_CONFIG.availabilityBadge}</span>
            <a href={CONTACT_CONFIG.mailtoHref} className={styles.mobileEmail}>
              {CONTACT_CONFIG.email}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
