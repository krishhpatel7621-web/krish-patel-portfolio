"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { VIDEO_PORTFOLIO, type VideoPortfolioItem } from "@/data/videos";
import styles from "./VideoPortfolioGallery.module.css";

interface VideoPortfolioGalleryProps {
  compactMode?: boolean;
}

const VIDEO_CATEGORIES = [
  "All",
  "Commercial Ad",
  "Real Estate & Drone",
  "Fashion & Jewellery",
  "Hospitality Promo",
  "Technical Explainer",
  "Travel Film",
  "Motion & Process",
] as const;

export default function VideoPortfolioGallery({ compactMode = false }: VideoPortfolioGalleryProps) {
  const [selectedCat, setSelectedCat] = useState<string>("All");
  const [activeVideo, setActiveVideo] = useState<VideoPortfolioItem | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  const items =
    selectedCat === "All"
      ? VIDEO_PORTFOLIO
      : VIDEO_PORTFOLIO.filter((v) => v.category === selectedCat);

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbarRow}>
        <div className={styles.filterStrip} role="tablist" aria-label="Filter video projects">
          {VIDEO_CATEGORIES.map((cat) => {
            const active = selectedCat === cat;
            const count =
              cat === "All"
                ? VIDEO_PORTFOLIO.length
                : VIDEO_PORTFOLIO.filter((v) => v.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCat(cat)}
                className={`${styles.filterChip} ${active ? styles.filterChipActive : ""}`}
              >
                <span>{cat}</span>
                <span className={styles.chipCount}>{count}</span>
              </button>
            );
          })}
        </div>

        <p className={styles.gridStatus}>
          Showing <strong>{items.length}</strong> of {VIDEO_PORTFOLIO.length} verified reels
          {compactMode ? " · Click any reel for full playback" : ""}
        </p>
      </div>

      <div className={`${styles.grid} filter-enter`} key={selectedCat}>
        {items.map((video) => (
          <article key={video.id} className={styles.reelCard}>
            <button
              type="button"
              className={styles.posterTrigger}
              onClick={() => setActiveVideo(video)}
              aria-label={`Play video: ${video.title}`}
            >
              <div className={styles.posterBox}>
                <img
                  src={video.poster}
                  alt={video.title}
                  loading="lazy"
                  decoding="async"
                  className={`${styles.posterImg} ${
                    video.aspect === "portrait" ? styles.posterFocusUpper : styles.posterFocusCenter
                  }`}
                />
                <div className={styles.posterOverlay} />
                <div className={styles.topOverlayMeta}>
                  <span className={styles.indexTag}>{video.index}</span>
                  <span className={styles.yearTag}>{video.year}</span>
                </div>

                <div className={styles.playWrap} aria-hidden="true">
                  <span className={styles.playHalo} />
                  <span className={styles.playBtn}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>

                <div className={styles.bottomOverlayMeta}>
                  <span className={styles.catBadge}>{video.category}</span>
                  <span className={styles.durBadge}>{video.duration}</span>
                </div>
              </div>
            </button>

            <div className={styles.details}>
              <div className={styles.titleRow}>
                <h3 className={styles.title}>{video.title}</h3>
              </div>
              <p className={styles.desc}>{video.description}</p>
              <div className={styles.techRow}>
                <span>{video.client}</span>
                <span>·</span>
                <span>{video.masterResolution}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* On-Demand Cinema Video Viewer Modal (zero video bytes loaded until clicked) */}
      {activeVideo && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`Video player: ${activeVideo.title}`}
          onClick={() => setActiveVideo(null)}
        >
          <div className={styles.modalPanel} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div>
                <span className={styles.modalIndex}>
                  {activeVideo.index} · {activeVideo.category} · {activeVideo.year}
                </span>
                <h3 className={styles.modalTitle}>{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
              >
                Close ✕
              </button>
            </div>

            <div className={styles.modalBody}>
              <div
                className={`${styles.playerFrame} ${
                  activeVideo.aspect === "landscape" ? styles.playerLandscape : styles.playerPortrait
                }`}
              >
                <video
                  key={activeVideo.videoSrc}
                  controls
                  autoPlay
                  playsInline
                  poster={activeVideo.poster}
                  className={styles.videoElement}
                >
                  <source src={activeVideo.videoSrc} type="video/mp4" />
                  Your browser does not support embedded MP4 playback.
                </video>
              </div>

              <div className={styles.modalMetaCol}>
                <div className={styles.metaGroup}>
                  <span>Client / Brand</span>
                  <strong>{activeVideo.client}</strong>
                </div>
                <div className={styles.metaGroup}>
                  <span>Year &amp; Duration</span>
                  <strong>
                    {activeVideo.year} · {activeVideo.duration}
                  </strong>
                </div>
                <div className={styles.metaGroup}>
                  <span>Source Format</span>
                  <strong>{activeVideo.masterResolution}</strong>
                </div>
                <div className={styles.metaGroup}>
                  <span>Craft &amp; Tools</span>
                  <strong>{activeVideo.software}</strong>
                </div>
                <p className={styles.modalDesc}>{activeVideo.description}</p>

                {activeVideo.relatedSlug && (
                  <Link
                    href={`/work/${activeVideo.relatedSlug}`}
                    className="btn btn--blue"
                    onClick={() => setActiveVideo(null)}
                  >
                    Open Full Case Study →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
