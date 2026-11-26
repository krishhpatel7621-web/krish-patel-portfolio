import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/SocialIcons";
import type { ProjectItem } from "@/data/projects";
import styles from "./HorizontalShowcase.module.css";

interface HorizontalShowcaseProps {
  projects: ProjectItem[];
}

export default function HorizontalShowcase({ projects }: HorizontalShowcaseProps) {
  return (
    <section className={styles.runway} aria-label="Horizontal Scroll Project Showcase">
      <div className={styles.stickyStage}>
        <div className="container">
          <div className={styles.stageHeader}>
            <div>
              <p className="eyebrow" style={{ color: "var(--color-lime)" }}>
                <span className="eyebrow-dot eyebrow-dot--lime" />
                03 / Horizontal Scroll Exhibition
              </p>
              <h2 className={styles.stageTitle}>
                Scroll vertically to glide across the studio archive.
              </h2>
            </div>
            <div className={styles.headerRight}>
              <span className={styles.scrollCueText}>
                CSS View-Timeline Track · 01 — {String(projects.length).padStart(2, "0")}
              </span>
              <div className={styles.progressTrack} aria-hidden="true">
                <div className={styles.progressFill} />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.viewportMask}>
          <div className={styles.horizontalRail}>
            {projects.map((project, idx) => (
              <article key={project.slug} className={styles.slideCard}>
                <Link href={`/work/${project.slug}`} className={styles.slideLink}>
                  <div className={`project-card-media ${styles.slideMedia}`}>
                    <img
                      src={project.heroImage}
                      alt={project.heroAlt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className={styles.slideNum}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.slideCat}>{project.primaryCategory}</span>
                  </div>

                  <div className={styles.slideMeta}>
                    <div className={styles.slideTitleRow}>
                      <h3>{project.title}</h3>
                      <span className={`project-card-arrow ${styles.arrowBadge}`} aria-hidden="true">
                        <ArrowUpRightIcon size={14} />
                      </span>
                    </div>
                    <p>{project.subtitle}</p>
                    <span className={styles.slideYear}>{project.year} · {project.tools[0]}</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
