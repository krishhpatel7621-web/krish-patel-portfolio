import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/SocialIcons";
import type { ProjectItem } from "@/data/projects";
import styles from "./StickyWorkStack.module.css";

interface StickyWorkStackProps {
  projects: ProjectItem[];
}

export default function StickyWorkStack({ projects }: StickyWorkStackProps) {
  return (
    <div className={styles.stackContainer}>
      {projects.map((project, idx) => (
        <article
          key={project.slug}
          className={styles.stackCard}
          style={
            {
              "--stack-i": idx,
              "--stack-top": `calc(var(--nav-height) + 1.25rem + ${idx * 18}px)`,
            } as React.CSSProperties
          }
        >
          <div className={styles.stackCardInner}>
            <div className={styles.leftMeta}>
              <div className={styles.topPills}>
                <span className={styles.indexNum}>{project.index}</span>
                <span className="badge badge--lime">{project.primaryCategory}</span>
                {project.liveUrl && <span className="badge badge--blue">Live Web</span>}
              </div>

              <h3 className={styles.title}>
                <Link href={`/work/${project.slug}`}>{project.title}</Link>
              </h3>
              <p className={styles.subtitle}>{project.subtitle}</p>
              <p className={styles.summary}>{project.summary}</p>

              <div className={styles.toolsRow}>
                {project.tools.slice(0, 3).map((t) => (
                  <span key={t} className={styles.toolPill}>
                    {t}
                  </span>
                ))}
              </div>

              <div className={styles.actionsRow}>
                <Link href={`/work/${project.slug}`} className="btn btn--blue">
                  <span>Inspect Case Study</span>
                  <ArrowUpRightIcon size={14} />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                  >
                    <span>Live URL</span>
                    <ArrowUpRightIcon size={14} />
                  </a>
                )}
              </div>
            </div>

            <Link href={`/work/${project.slug}`} className={styles.rightMedia}>
              <div className={`project-card-media ${styles.mediaViewport}`}>
                <img
                  src={project.heroImage}
                  alt={project.heroAlt}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className={styles.imgPrimary}
                />
                <img
                  src={project.hoverImage}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className={styles.imgHover}
                />
              </div>
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
