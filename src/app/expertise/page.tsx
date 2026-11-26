import type { Metadata } from "next";
import Link from "next/link";
import ContactCTA from "@/components/ContactCTA";
import ScrollRevealWords from "@/components/ScrollRevealWords";
import { ArrowUpRightIcon } from "@/components/SocialIcons";
import { EXPERTISE_TRACKS, ROLE_PILLARS, SITE_META } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Expertise & Vibe Coding",
  description:
    "Explore Krish Patel's capabilities across UI/UX Design, Vibe Coding & Website Building, Graphic Design, Branding, Video Editing, and Social Media Management.",
  alternates: {
    canonical: "/expertise",
  },
};

export default function ExpertisePage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <p className="eyebrow hero-fade-up" style={{ "--stagger": 0 } as React.CSSProperties}>
            <span className="eyebrow-dot" />
            Skills, Tools &amp; Vibe Coding
          </p>
          <h1 className={styles.title}>
            <ScrollRevealWords
              text="Six core identities, one creative workflow."
              highlightWords={["creative", "workflow"]}
              highlightClass={styles.blue}
            />
          </h1>
          <p className={`${styles.subtitle} hero-fade-up`} style={{ "--stagger": 3 } as React.CSSProperties}>
            {SITE_META.vibeStatement}
          </p>

          <div className={`${styles.rolePills} hero-fade-up`} style={{ "--stagger": 4 } as React.CSSProperties}>
            {ROLE_PILLARS.map((role) => (
              <span key={role} className="badge badge--lime">
                {role}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.tracksSection}>
        <div className="container">
          <div className={styles.stickyShell}>
            <aside className={`${styles.stickySidebar} sticky-col`}>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Disciplines Index
              </p>
              <nav className={styles.jumpCol} aria-label="Expertise tracks">
                {EXPERTISE_TRACKS.map((t) => (
                  <a key={t.id} href={`#${t.id}`} className={styles.jumpRow}>
                    <span className={styles.jumpNum}>{t.number}</span>
                    <span>{t.title}</span>
                  </a>
                ))}
              </nav>
            </aside>

            <div className={styles.tracksLedger}>
              {EXPERTISE_TRACKS.map((track, idx) => {
                const related = PROJECTS.filter((p) => track.featuredSlugs.includes(p.slug));
                return (
                  <article
                    key={track.id}
                    id={track.id}
                    className={`${styles.trackBand} ${idx === 0 ? "hero-fade-up" : "reveal-curtain"}`}
                    style={idx === 0 ? ({ "--stagger": 4 } as React.CSSProperties) : undefined}
                  >
                    <div className={styles.trackHead}>
                      <span className={styles.trackNum}>{track.number}</span>
                      <span className="badge">{track.subtitle}</span>
                    </div>
                    <h2 className={styles.trackTitle}>{track.title}</h2>
                    <p className={styles.trackDesc}>{track.description}</p>

                    <div className={`${styles.trackMedia} scroll-expand-plate`}>
                      <div className="media-frame">
                        <img src={track.previewImage} alt={track.previewAlt} loading={idx === 0 ? "eager" : "lazy"} />
                      </div>
                    </div>

                    <div className={styles.columns}>
                      <div>
                        <h3 className={styles.miniHeading}>Key Deliverables</h3>
                        <ul className={styles.miniList}>
                          {track.deliverables.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className={styles.miniHeading}>Tools &amp; Stack</h3>
                        <div className={styles.toolChips}>
                          {track.tools.map((tool) => (
                            <span key={tool} className="badge">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className={styles.relatedWrap}>
                      <span className={styles.miniHeading}>Verified Proof</span>
                      <div className={styles.relatedLinks}>
                        {related.map((proj) => (
                          <Link key={proj.slug} href={`/work/${proj.slug}`} className={styles.projectPill}>
                            <span>{proj.title}</span>
                            <ArrowUpRightIcon size={13} />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
