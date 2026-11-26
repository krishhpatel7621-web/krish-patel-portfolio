import type { Metadata } from "next";
import ContactCTA from "@/components/ContactCTA";
import WorkGalleryClient from "@/components/WorkGalleryClient";
import { PROJECTS } from "@/data/projects";
import { VIDEO_PORTFOLIO } from "@/data/videos";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Selected Work & Video Portfolio",
  description:
    "Explore Krish Patel's live websites, UI/UX case studies, brand identities, commercial graphics, and 15 curated video editing projects.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <section className={styles.headerSection}>
        <div className="container">
          <p className="eyebrow hero-fade-up" style={{ "--stagger": 0 } as React.CSSProperties}>
            <span className="eyebrow-dot" />
            Portfolio Archive · {PROJECTS.length} Case Studies · {VIDEO_PORTFOLIO.length} Video Works
          </p>
          <h1 className={styles.title}>
            <span className="hero-line-clip">
              <span className="hero-line-inner" style={{ "--stagger": 1 } as React.CSSProperties}>
                Live builds, brand systems
              </span>
            </span>
            <span className="hero-line-clip">
              <span className="hero-line-inner" style={{ "--stagger": 2 } as React.CSSProperties}>
                &amp; <span className={styles.blue}>cinema reels.</span>
              </span>
            </span>
          </h1>
          <p className={`${styles.subtitle} hero-fade-up`} style={{ "--stagger": 3 } as React.CSSProperties}>
            Filter by discipline to inspect live vibe-coded production websites, multi-screen UI/UX
            architectures, brand stationery systems, and on-demand 4K video edits.
          </p>
        </div>
      </section>

      <section className={styles.gallerySection}>
        <div className="container">
          <WorkGalleryClient projects={PROJECTS} />
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
