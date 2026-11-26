import type { Metadata } from "next";
import Link from "next/link";
import ContactCTA from "@/components/ContactCTA";
import ScrollRevealWords from "@/components/ScrollRevealWords";
import { ArrowUpRightIcon, InstagramIcon, LinkedInIcon } from "@/components/SocialIcons";
import { CONTACT_INFO, EDUCATION, ROLE_PILLARS, SITE_META } from "@/data/profile";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Four years of offline freelancing, Social Media Management, Video Editing, UI/UX design, Vibe Coding, and Charutar Vidya Mandal University study of Krish Patel.",
  alternates: { canonical: "/about" },
};

const JOURNEY_CHAPTERS = [
  {
    year: "2021 – 2022",
    title: "Visual Curiosity & Photoshop Foundations",
    body: "Started exploring graphic manipulation, typography slicing ('DESIGN', 'SHADOW'), personal portraits, and brand posters in Adobe Photoshop—learning light, contrast, layering, and visual storytelling from scratch.",
  },
  {
    year: "2023 – 2025",
    title: "4 Years of Offline Freelancing, Social Media & CVM University",
    body: "Started Computer Science & Design at Charutar Vidya Mandal University (CVM University) via GCET (June 2023 – June 2027) while working independently with clients across graphic design, branding systems, UI/UX layouts, and social media content management.",
  },
  {
    year: "2025 – 2026",
    title: "MysteryDigiWebs Internship, 4K Reels & Vibe Coding",
    body: "Completed a UI/UX Design Internship at MysteryDigiWebs (15 June 2026 – 15 July 2026; updated certificate requested), edited 25+ commercial and real-estate video projects, managed social publishing workflows, and built live websites like NOVEXA Agency and Sarita Pujari's fashion portfolio via AI-assisted vibe coding.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <p className="eyebrow hero-fade-up" style={{ "--stagger": 0 } as React.CSSProperties}>
            <span className="eyebrow-dot" />
            About Krish Patel
          </p>
          <h1 className={styles.title}>
            <ScrollRevealWords
              text="Visual storyteller, UI/UX designer & vibe coder."
              highlightWords={["vibe", "coder"]}
              highlightClass={styles.blue}
            />
          </h1>

          <div className={styles.introGrid}>
            <div className={`${styles.storyCol} hero-fade-up`} style={{ "--stagger": 3 } as React.CSSProperties}>
              <div className={styles.rolesWrap}>
                {ROLE_PILLARS.map((r) => (
                  <span key={r} className="badge badge--lime">
                    {r}
                  </span>
                ))}
              </div>

              <p className={styles.lead}>{SITE_META.subheadline}</p>

              <p className={styles.bodyText}>
                Based in Gujarat, India with 4 years of independent offline freelancing experience
                while studying {EDUCATION.degree} at <strong>{EDUCATION.university}</strong> (
                {EDUCATION.period}), I bridge visual communication, social media management,
                interface architecture, video storytelling, and AI-assisted web development.
              </p>
              <p className={styles.bodyText}>
                {SITE_META.vibeStatement} That workflow lets me take an idea from rough wireframe or
                brand moodboard directly into deployed interactive experiences like{" "}
                <a href="https://novexaagency.com/" target="_blank" rel="noopener noreferrer" className={styles.inlineBlue}>
                  novexaagency.com ↗
                </a>{" "}
                and{" "}
                <a
                  href="https://sarita-pujari-portfolio.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inlineBlue}
                >
                  sarita-pujari-portfolio.vercel.app ↗
                </a>
                .
              </p>

              <div className={styles.socialRow}>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <LinkedInIcon size={17} />
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon size={13} />
                </a>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <InstagramIcon size={17} />
                  <span>{CONTACT_INFO.instagramHandle}</span>
                  <ArrowUpRightIcon size={13} />
                </a>
              </div>

              <div className={styles.quickMeta}>
                <div>
                  <span>Degree</span>
                  <strong>{EDUCATION.degree}</strong>
                </div>
                <div>
                  <span>University</span>
                  <strong>{EDUCATION.university}</strong>
                </div>
                <div>
                  <span>Recent Internship</span>
                  <strong>UI/UX Intern · MysteryDigiWebs</strong>
                </div>
              </div>
            </div>

            <div className={`${styles.visualCol} hero-media-reveal`} style={{ "--stagger": 2 } as React.CSSProperties}>
              <div className={styles.layeredComposition}>
                <div className={styles.compBack}>
                  <img
                    src="/assets/brand/krish-studio-portrait.webp"
                    alt="Krish Patel self-portrait studio graphic"
                    loading="eager"
                  />
                </div>
                <div className={`${styles.compFront} parallax-float-layer`}>
                  <img
                    src="/assets/projects/live-sites/novexa-desktop-hero.webp"
                    alt="NOVEXA Agency live web build"
                    loading="eager"
                  />
                </div>
                <div className={styles.compCard}>
                  <img
                    src="/assets/brand/krish-card-mockup.webp"
                    alt="Krish Patel personal business card mockup"
                    loading="eager"
                  />
                </div>
              </div>
              <p className={styles.caption}>
                Archive studio self-portrait layered alongside personal brand stationery and live web work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.journeyBand}>
        <div className="container">
          <div className={`${styles.sectionHeader} reveal-on-scroll`}>
            <p className="eyebrow" style={{ color: "var(--color-lime)" }}>
              <span className="eyebrow-dot eyebrow-dot--lime" />
              Design Journey
            </p>
            <h2 className={styles.subTitle}>From early posters to shipped web platforms.</h2>
          </div>

          <div className={styles.chaptersList}>
            {JOURNEY_CHAPTERS.map((chap, idx) => (
              <article key={chap.year} className={`${styles.chapterRow} reveal-curtain`}>
                <div className={styles.chapLeft}>
                  <span className={styles.chapIndex}>0{idx + 1}</span>
                  <span className={styles.chapYear}>{chap.year}</span>
                </div>
                <div className={styles.chapRight}>
                  <h3>{chap.title}</h3>
                  <p>{chap.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.approachGrid}>
            <div className={`${styles.approachBlock} sticky-col reveal-on-scroll`}>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Creative &amp; Technical Approach
              </p>
              <h2 className={`${styles.subTitle} scroll-type-illuminate`}>How ideas become live artifacts.</h2>
              <ul className={styles.approachList}>
                <li>
                  <strong>01 · Story &amp; Context First</strong> — Understanding whether a piece belongs
                  on a 9:16 mobile reel, an A4 print menu, or a multi-page web platform.
                </li>
                <li>
                  <strong>02 · Visual Direction &amp; Wireframes</strong> — Structuring layout, typography,
                  and color contrast before diving into production polish.
                </li>
                <li>
                  <strong>03 · Vibe Coding to Production</strong> — Leveraging AI-assisted engineering to
                  transform static designs directly into fast, responsive, live websites.
                </li>
              </ul>
            </div>

            <div className={`${styles.goalsBlock} reveal-on-scroll`}>
              <span className="badge badge--blue">Open to Work &amp; Collaborations</span>
              <h3>Available for Full-Time, Part-Time, Remote &amp; Freelance Roles</h3>
              <p>
                Advancing toward my June 2027 graduation at {EDUCATION.university}, I am actively open
                to full-time roles, part-time positions, remote jobs, freelance graphic/UI design,
                video editing, social media management, and complete website builds.
              </p>

              <div className={styles.cardLinks}>
                <Link href="/work" className="btn btn--blue">
                  Inspect All Work
                </Link>
                <Link href="/experience" className="btn btn--outline">
                  MysteryDigiWebs &amp; Timeline
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
