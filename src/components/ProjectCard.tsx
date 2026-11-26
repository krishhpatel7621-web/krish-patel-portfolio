import Link from "next/link";
import type { ProjectItem } from "@/data/projects";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: ProjectItem;
  priority?: boolean;
  variant?: "default" | "compact";
}

export default function ProjectCard({
  project,
  priority = false,
  variant = "default",
}: ProjectCardProps) {
  return (
    <article className={`project-card ${styles.card} ${variant === "compact" ? styles.compact : ""}`}>
      <Link href={`/work/${project.slug}`} className={styles.cardLink}>
        <div className={`project-card-media media-frame ${styles.mediaBox}`}>
          <img
            src={project.heroImage}
            alt={project.heroAlt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className={styles.primaryImg}
          />
          <img
            src={project.hoverImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className={styles.hoverImg}
          />
          <div className={styles.topMeta}>
            <span className="badge">{project.primaryCategory}</span>
            <span className={styles.indexChip}>{project.index}</span>
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.titleRow}>
            <div>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.subtitle}>{project.subtitle}</p>
            </div>
            <span className={`project-card-arrow ${styles.arrowCircle}`} aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path
                  d="M3 12L12 3M12 3H5M12 3V10"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>

          {variant === "default" && <p className={styles.summary}>{project.summary}</p>}

          <div className={styles.footerMeta}>
            <span className={styles.year}>{project.year}</span>
            <span className={styles.dot} aria-hidden="true">·</span>
            <span className={styles.tools}>{project.tools.slice(0, 2).join(" / ")}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
