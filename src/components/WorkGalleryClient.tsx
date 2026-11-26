"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRightIcon } from "@/components/SocialIcons";
import VideoPortfolioGallery from "@/components/VideoPortfolioGallery";
import { PROJECT_CATEGORIES, type ProjectCategory, type ProjectItem } from "@/data/projects";
import { VIDEO_PORTFOLIO } from "@/data/videos";
import styles from "./WorkGalleryClient.module.css";

interface WorkGalleryClientProps {
  projects: ProjectItem[];
}

export default function WorkGalleryClient({ projects }: WorkGalleryClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter(
          (p) => p.primaryCategory === selectedCategory || p.categories.includes(selectedCategory)
        );

  const countFor = (cat: "All" | ProjectCategory) =>
    cat === "All"
      ? projects.length
      : projects.filter((p) => p.primaryCategory === cat || p.categories.includes(cat)).length;

  const showVideoGallery = selectedCategory === "All" || selectedCategory === "Video Editing";

  return (
    <div>
      <div className={styles.filterBar} role="tablist" aria-label="Filter projects by category">
        {PROJECT_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`${styles.filterBtn} ${active ? styles.filterActive : ""}`}
            >
              <span>{category}</span>
              <span className={styles.count}>
                {category === "Video Editing"
                  ? `${countFor(category)} + ${VIDEO_PORTFOLIO.length} Reels`
                  : countFor(category)}
              </span>
            </button>
          );
        })}
      </div>

      <div className={styles.resultMeta}>
        <span>
          Showing <strong>{filteredProjects.length}</strong> curated case{" "}
          {filteredProjects.length === 1 ? "study" : "studies"}
          {showVideoGallery ? ` + ${VIDEO_PORTFOLIO.length} playable video edits` : ""}
          {selectedCategory !== "All" ? ` in ${selectedCategory}` : " across all disciplines"}
        </span>
      </div>

      {/* Editorial Asymmetric Rows (replacing uniform rounded box grid) */}
      <div key={selectedCategory} className={`${styles.editorialStack} filter-enter`}>
        {filteredProjects.map((project, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <article
              key={project.slug}
              className={`${styles.editorialRow} ${reversed ? styles.rowReversed : ""} ${
                idx === 0 ? "" : "reveal-curtain"
              }`}
            >
              <Link href={`/work/${project.slug}`} className={styles.visualSide}>
                <div
                  className={`project-card-media ${styles.mediaStage}`}
                  style={{ viewTransitionName: `project-hero-${project.slug}` }}
                >
                  <img
                    src={project.heroImage}
                    alt={project.heroAlt}
                    loading={idx < 2 ? "eager" : "lazy"}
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
                  <span className={styles.indexFloat}>{project.index}</span>
                </div>
              </Link>

              <div className={styles.infoSide}>
                <div className={styles.metaLine}>
                  <span className="badge badge--lime">{project.primaryCategory}</span>
                  <span className={styles.yearText}>{project.year}</span>
                  {project.liveUrl && <span className="badge badge--blue">Live Website</span>}
                </div>

                <h2 className={styles.rowTitle}>
                  <Link href={`/work/${project.slug}`}>{project.title}</Link>
                </h2>
                <p className={styles.rowSub}>{project.subtitle}</p>
                <p className={styles.rowSummary}>{project.summary}</p>

                <div className={styles.toolStrip}>
                  {project.tools.map((t) => (
                    <span key={t} className={styles.toolTag}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className={styles.rowActions}>
                  <Link href={`/work/${project.slug}`} className="btn btn--primary">
                    <span>Open Case Study</span>
                    <ArrowUpRightIcon size={14} />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRightIcon size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Dedicated Full Cinema Video Portfolio Section */}
      {showVideoGallery && (
        <section id="video-cinema" className={styles.videoSection}>
          <div className={styles.videoHeader}>
            <div>
              <p className="eyebrow" style={{ color: "var(--color-lime)" }}>
                <span className="eyebrow-dot eyebrow-dot--lime" />
                Video Editing Archive · {VIDEO_PORTFOLIO.length} Curated Films &amp; Reels
              </p>
              <h2 className={styles.videoTitle}>
                Cinema Video &amp; Reel Portfolio
              </h2>
            </div>
            <p className={styles.videoNote}>
              Every clip below is sourced from my original studio archive and compressed into lightweight
              H.264 previews with custom posters. Click any frame to launch the on-demand player.
            </p>
          </div>
          <VideoPortfolioGallery />
        </section>
      )}
    </div>
  );
}
