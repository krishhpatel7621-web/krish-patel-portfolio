"use client";

import { useEffect, useState } from "react";
import type { ProjectMedia } from "@/data/projects";
import styles from "./CaseStudyGallery.module.css";

interface CaseStudyGalleryProps {
  items: ProjectMedia[];
}

export default function CaseStudyGallery({ items }: CaseStudyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      <div className={styles.grid}>
        {items.map((item, idx) => (
          <figure
            key={item.src}
            className={`${styles.figure} ${
              item.aspect === "wide"
                ? styles.wide
                : item.aspect === "landscape"
                ? styles.landscape
                : ""
            } reveal-clip-media`}
          >
            <button
              type="button"
              className={styles.trigger}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Inspect image: ${item.caption}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className={styles.img}
              />
              <span className={styles.zoomHint} aria-hidden="true">
                Expand
              </span>
            </button>
            <figcaption className={styles.caption}>
              <span className={styles.figIndex}>{String(idx + 1).padStart(2, "0")}</span>
              <span>{item.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {activeItem && activeIndex !== null && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          onClick={() => setActiveIndex(null)}
        >
          <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
            <div className={styles.lightboxBar}>
              <span className={styles.lightboxCounter}>
                {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <p className={styles.lightboxTitle}>{activeItem.caption}</p>
              <div className={styles.lightboxControls}>
                <button
                  type="button"
                  className={styles.lbBtn}
                  onClick={() => setActiveIndex((activeIndex - 1 + items.length) % items.length)}
                  aria-label="Previous image"
                >
                  Prev
                </button>
                <button
                  type="button"
                  className={styles.lbBtn}
                  onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                  aria-label="Next image"
                >
                  Next
                </button>
                <button
                  type="button"
                  className={`${styles.lbBtn} ${styles.lbClose}`}
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close lightbox"
                >
                  Close
                </button>
              </div>
            </div>
            <div className={styles.lightboxMedia}>
              <img src={activeItem.src} alt={activeItem.alt} className={styles.lightboxImg} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
