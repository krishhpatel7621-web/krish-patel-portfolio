import Link from "next/link";
import ContactCTA from "@/components/ContactCTA";
import HorizontalShowcase from "@/components/HorizontalShowcase";
import ScrollRevealWords from "@/components/ScrollRevealWords";
import { ArrowUpRightIcon, LinkedInIcon } from "@/components/SocialIcons";
import StickyWorkStack from "@/components/StickyWorkStack";
import VideoPortfolioGallery from "@/components/VideoPortfolioGallery";
import { CONTACT_INFO, EDUCATION, EXPERIENCE_LIST, EXPERTISE_TRACKS, ROLE_PILLARS, SITE_META } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { VIDEO_PORTFOLIO } from "@/data/videos";
import styles from "./page.module.css";

const MARQUEE_ITEMS = [
  "UI/UX DESIGN",
  "VIBE CODING",
  "WEBSITE BUILDING",
  "VIDEO EDITING",
  "GRAPHIC DESIGN",
  "CREATIVE DEVELOPMENT",
  "BRAND IDENTITY",
];

export default function HomePage() {
  const liveProjects = PROJECTS.filter((p) => p.liveUrl);
  const stackProjects = PROJECTS.slice(2, 6); // Bait Al Anaqah, Nike Commerce, Vraj Vihar Reels, Sundari Commercials
  const horizontalProjects = PROJECTS.slice(4); // Reels, Branding, Print, Web Concepts, Creative Lab

  return (
    <>
      {/* 1. CINEMATIC HERO SECTION */}
      <section className={styles.hero}>
        <div className={`${styles.heroBackdropOrb} hero-ambient-orb`} aria-hidden="true" />
        <div className={`${styles.heroBackdropOrbBlue} hero-ambient-orb`} aria-hidden="true" />

        <div className="container">
          <div className={styles.heroTopMeta}>
            <div className={`${styles.roleRibbon} hero-kicker-reveal`}>
              {ROLE_PILLARS.map((role) => (
                <span key={role} className={styles.roleTag}>
                  {role}
                </span>
              ))}
            </div>
            <span className={`${styles.heroLocation} hero-fade-up`} style={{ "--stagger": 1 } as React.CSSProperties}>
              CVM University · Class of 2027
            </span>
          </div>

          <div className={styles.heroBrandRow}>
            <span className="hero-brand-reveal">
              <span className={`hero-brand-inner ${styles.heroBrandDisplay}`}>
                KRISH PATEL<span>®</span>
              </span>
            </span>
          </div>

          <h1 className={styles.heroTitle}>
            <span className="hero-line-clip">
              <span className="hero-line-inner" style={{ "--stagger": 1 } as React.CSSProperties}>
                Designing ideas into
              </span>
            </span>
            <span className="hero-line-clip">
              <span className="hero-line-inner" style={{ "--stagger": 2 } as React.CSSProperties}>
                <span className={styles.blueWord}>meaningful</span> digital
              </span>
            </span>
            <span className="hero-line-clip">
              <span className="hero-line-inner" style={{ "--stagger": 3 } as React.CSSProperties}>
                experiences.
              </span>
            </span>
          </h1>

          <div className={styles.heroGrid}>
            <div className={styles.heroIntroCol}>
              <p className={`${styles.heroLead} hero-fade-up`} style={{ "--stagger": 4 } as React.CSSProperties}>
                {SITE_META.subheadline}
              </p>

              <div className={`${styles.heroButtons} hero-fade-up`} style={{ "--stagger": 5 } as React.CSSProperties}>
                <Link href="/work" className="btn btn--blue">
                  <span>Explore Selected Work</span>
                  <ArrowUpRightIcon size={15} />
                </Link>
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
                <Link href="/contact" className="btn btn--outline">
                  Let&apos;s Collaborate
                </Link>
              </div>

              <div className={`${styles.scrollHint} hero-fade-up`} style={{ "--stagger": 6 } as React.CSSProperties}>
                <div className="scroll-cue-line" aria-hidden="true" />
                <span>
                  Scroll to experience · {PROJECTS.length} case studies · {VIDEO_PORTFOLIO.length} video works
                </span>
              </div>
            </div>

            <div className={`${styles.heroVisualCol} hero-media-reveal`} style={{ "--stagger": 2 } as React.CSSProperties}>
              <div className={styles.heroStage}>
                <Link href="/work/novexa-agency" className={styles.stageMain} aria-label="View NOVEXA Agency Live Website Case Study">
                  <img
                    src="/assets/projects/live-sites/novexa-desktop-hero.webp"
                    alt="NOVEXA Agency live creative digital agency website designed and built with vibe coding"
                    loading="eager"
                  />
                  <span className={styles.stageCaption}>LIVE WEB · novexaagency.com</span>
                </Link>

                <Link
                  href="/work/bait-al-anaqah"
                  className={`${styles.stageDarkInset} ambient-float-alt`}
                  aria-label="View Bait Al Anaqah Case Study"
                >
                  <img
                    src="/assets/projects/bait-al-anaqah/hero-dark.webp"
                    alt="Bait Al Anaqah luxury tailoring web design"
                    loading="eager"
                  />
                </Link>

                <Link
                  href="/work/nike-sneaker-commerce"
                  className={`${styles.stageFloatPhone} ambient-float`}
                  aria-label="View Nike Air Sneaker Commerce Case Study"
                >
                  <img
                    src="/assets/projects/nike-commerce/mobile-showcase.webp"
                    alt="Nike Air Max iOS mobile app showcase"
                    loading="eager"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DISCIPLINE MARQUEE TICKER */}
      <div className={`${styles.marqueeBand} marquee-wrapper`} aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className={styles.marqueeItem}>
              <span>{item}</span>
              <span className={styles.marqueeDot} />
            </span>
          ))}
        </div>
      </div>

      {/* 3. LIVE DEPLOYED WEBSITES BAND (VIBE CODING SHOWCASE) */}
      <section className={styles.liveShowcaseBand}>
        <div className="container">
          <div className={`${styles.liveHeader} reveal-on-scroll`}>
            <div>
              <p className="eyebrow" style={{ color: "var(--color-lime)" }}>
                <span className="eyebrow-dot eyebrow-dot--lime" />
                01 / Live Website Builds &amp; Vibe Coding
              </p>
              <h2 className={styles.liveTitle}>
                Concepts turned into live, deployed production websites.
              </h2>
            </div>
            <p className={styles.liveLead}>{SITE_META.vibeStatement}</p>
          </div>

          <div className={styles.liveSpreadGrid}>
            {liveProjects.map((proj, idx) => (
              <article key={proj.slug} className={`${styles.liveFeatureRow} reveal-curtain`}>
                <div className={styles.liveInfoCol}>
                  <span className={styles.liveIndex}>LIVE 0{idx + 1} · {proj.year}</span>
                  <h3>{proj.title}</h3>
                  <p className={styles.liveSub}>{proj.subtitle}</p>
                  <p className={styles.liveDesc}>{proj.summary}</p>
                  <div className={styles.liveActions}>
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--lime"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRightIcon size={14} />
                      </a>
                    )}
                    <Link href={`/work/${proj.slug}`} className={styles.liveCaseLink}>
                      Case Study Breakdown →
                    </Link>
                  </div>
                </div>

                <div className={styles.liveVisualCol}>
                  <Link href={`/work/${proj.slug}`} className={`${styles.liveDesktopFrame} scroll-expand-plate`}>
                    <img src={proj.heroImage} alt={proj.heroAlt} loading="lazy" />
                  </Link>
                  {proj.gallery[2] && (
                    <div className={`${styles.liveMobileOverlay} parallax-float-layer`}>
                      <img src={proj.gallery[2].src} alt={proj.gallery[2].alt} loading="lazy" />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STICKY STACKED SELECTED WORK */}
      <section className={styles.stackSection}>
        <div className="container">
          <div className={`${styles.stackHeader} reveal-on-scroll`}>
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                02 / Sticky Case Study Stack
              </p>
              <h2 className={styles.sectionTitle}>
                <ScrollRevealWords
                  text="Flagship projects layered in motion."
                  highlightWords={["motion"]}
                  highlightClass={styles.blueWord}
                />
              </h2>
            </div>
            <Link href="/work" className="btn btn--primary">
              Full Work Archive ({PROJECTS.length}) →
            </Link>
          </div>

          <StickyWorkStack projects={stackProjects} />
        </div>
      </section>

      {/* 5. VERTICAL-TO-HORIZONTAL CSS VIEW-TIMELINE SHOWCASE */}
      <HorizontalShowcase projects={horizontalProjects} />

      {/* 6. SCROLL-ILLUMINATED MANIFESTO (BACKGROUND TONE + TEXT FILL) */}
      <section className={`${styles.manifestoBand} scroll-tone-shift`}>
        <div className="container">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            Creative Philosophy
          </p>
          <h2 className={`${styles.manifestoStatement} scroll-type-illuminate`}>
            Great design lives where structural clarity, visual storytelling, and AI-assisted
            craft converge into living digital experiences.
          </h2>
        </div>
      </section>

      {/* 7. VIDEO PORTFOLIO SHOWREEL GALLERY */}
      <section id="video-editing" className={styles.videoBand}>
        <div className="container">
          <div className={`${styles.videoBandHeader} reveal-on-scroll`}>
            <div>
              <p className="eyebrow" style={{ color: "var(--color-lime)" }}>
                <span className="eyebrow-dot eyebrow-dot--lime" />
                04 / Video Editing &amp; Motion Showreel
              </p>
              <h2 className={styles.videoHeading}>
                Commercial reels, drone films &amp; 4K brand edits.
              </h2>
              <p className={styles.videoIntro}>
                All {VIDEO_PORTFOLIO.length} verified productions extracted directly from my archive — spanning 4K bridal jewellery commercials, hospitality promos, Gujarat real-estate aerial reels, and kinetic typography edits.
              </p>
            </div>
            <Link href="/work#video-cinema" className="btn btn--lime">
              Full Video Archive ({VIDEO_PORTFOLIO.length}) →
            </Link>
          </div>

          <VideoPortfolioGallery compactMode />
        </div>
      </section>

      {/* 8. CAPABILITIES LEDGER */}
      <section className="section">
        <div className="container">
          <div className={`${styles.sectionHeader} reveal-on-scroll`}>
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                05 / Capabilities &amp; Vibe Coding
              </p>
              <h2 className={styles.sectionTitle}>Design craft meets AI-assisted development.</h2>
            </div>
            <Link href="/expertise" className="btn btn--outline">
              Full Expertise Matrix
            </Link>
          </div>

          <div className={styles.expertiseList}>
            {EXPERTISE_TRACKS.map((track) => (
              <Link
                key={track.id}
                href={`/expertise#${track.id}`}
                className={`${styles.expertiseRow} reveal-on-scroll`}
              >
                <span className={styles.expNum}>{track.number}</span>
                <div className={styles.expMain}>
                  <h3 className={styles.expTitle}>{track.title}</h3>
                  <p className={styles.expSub}>{track.subtitle}</p>
                </div>
                <div className={styles.expTools}>
                  {track.tools.slice(0, 3).map((tool) => (
                    <span key={tool} className="badge">
                      {tool}
                    </span>
                  ))}
                </div>
                <div className={styles.expThumb}>
                  <img src={track.previewImage} alt={track.previewAlt} loading="lazy" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <hr className="hairline reveal-rule-draw" />
      </div>

      {/* 9. BROADSHEET ABOUT + VERIFIED EXPERIENCE & CVM UNIVERSITY */}
      <section className="section">
        <div className="container">
          <div className={styles.aboutExpGrid}>
            <div className={`${styles.aboutEditorial} sticky-col reveal-on-scroll`}>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                06 / Background &amp; Philosophy
              </p>
              <h2 className={styles.sectionTitle}>
                Designer at heart, vibe coder in practice.
              </h2>
              <p className={styles.sectionDesc}>
                Studying {EDUCATION.degree} at {EDUCATION.university} ({EDUCATION.period}) and trained
                as a UI/UX Design Intern at MysteryDigiWebs, I pair visual storytelling with rapid
                AI-assisted website building to ship complete digital products.
              </p>
              <div className={styles.layeredPortrait}>
                <img
                  src="/assets/brand/krish-studio-portrait.webp"
                  alt="Krish Patel creative studio self-portrait edit"
                  loading="lazy"
                  className={`${styles.portraitMain} reveal-clip-media`}
                />
                <img
                  src="/assets/brand/krish-card-mockup.webp"
                  alt="Krish Patel Designer business card"
                  loading="lazy"
                  className={`${styles.portraitFloat} parallax-float-layer`}
                />
              </div>
              <Link href="/about" className="btn btn--outline">
                Read Full Story
              </Link>
            </div>

            <div className={`${styles.expEditorial} reveal-on-scroll`}>
              <div className={styles.expPreviewHeader}>
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  07 / Verified Experience &amp; Education
                </p>
                <Link href="/experience" className={styles.inlineLink}>
                  Full Timeline &amp; Certificate →
                </Link>
              </div>

              <div className={styles.ledgerList}>
                <article className={`${styles.ledgerItem} reveal-curtain`}>
                  <div className={styles.ledgerTop}>
                    <span className="badge badge--blue">Education</span>
                    <span className={styles.tlDate}>{EDUCATION.period}</span>
                  </div>
                  <h3>{EDUCATION.degree}</h3>
                  <p className={styles.tlOrg}>{EDUCATION.university}</p>
                  <p className={styles.tlSummary}>{EDUCATION.collegeNote}</p>
                </article>

                {EXPERIENCE_LIST.map((exp) => (
                  <article key={exp.id} className={`${styles.ledgerItem} reveal-curtain`}>
                    <div className={styles.ledgerTop}>
                      <span className="badge badge--lime">{exp.durationBadge || exp.type}</span>
                      <span className={styles.tlDate}>{exp.period}</span>
                    </div>
                    <h3>{exp.role}</h3>
                    <p className={styles.tlOrg}>{exp.organization}</p>
                    <p className={styles.tlSummary}>{exp.summary}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
