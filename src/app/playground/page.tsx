import type { Metadata } from "next";
import ContactCTA from "@/components/ContactCTA";
import PlaygroundClient from "@/components/PlaygroundClient";
import VideoReelPlayer from "@/components/VideoReelPlayer";
import { PROJECTS } from "@/data/projects";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Creative Playground",
  description:
    "Experimental typography studies, live Photoshop breakdown reels, motion intros, and CSS-first interactive experiments by Krish Patel.",
  alternates: {
    canonical: "/playground",
  },
};

const LAB_GALLERY = [
  {
    src: "/assets/projects/creative-lab/type-shadow.webp",
    title: "SHADOW — Vanishing-Point Floor Projection",
    tag: "Typography",
  },
  {
    src: "/assets/projects/creative-lab/type-design.webp",
    title: "DESIGN — Diagonal Gradient Slice",
    tag: "Typography",
  },
  {
    src: "/assets/projects/creative-lab/type-frozen.webp",
    title: "FROZEN — Directional Motion Blur",
    tag: "Motion Type",
  },
  {
    src: "/assets/projects/creative-lab/type-krish-glitch.webp",
    title: "KRISH — Chromatic Aberration Glitch",
    tag: "Identity Lab",
  },
  {
    src: "/assets/projects/creative-lab/type-valorant.webp",
    title: "VALORANT — Character Mask Depth Study",
    tag: "Compositing",
  },
  {
    src: "/assets/projects/creative-lab/type-character-frame.webp",
    title: "Cyber Frame — Character Layering Study",
    tag: "Visual Concept",
  },
  {
    src: "/assets/projects/creative-lab/portrait-type-blend.webp",
    title: "Self-Portrait Kinetic Type Blend",
    tag: "Experimental",
  },
  {
    src: "/assets/projects/creative-lab/esports-underdog-poster.webp",
    title: "NBA Esports — Championship Composite",
    tag: "Poster Lab",
  },
];

export default function PlaygroundPage() {
  const labProject = PROJECTS.find((p) => p.slug === "kinetic-type-motion-lab");
  const labVideos = labProject?.videos || [];

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <p className="eyebrow hero-fade-up" style={{ "--stagger": 0 } as React.CSSProperties}>
            <span className="eyebrow-dot" />
            Creative Playground
          </p>
          <h1 className={styles.title}>
            <span className="hero-line-clip">
              <span className="hero-line-inner" style={{ "--stagger": 1 } as React.CSSProperties}>
                Experiments in type,
              </span>
            </span>
            <span className="hero-line-clip">
              <span className="hero-line-inner" style={{ "--stagger": 2 } as React.CSSProperties}>
                <span className={styles.blue}>motion &amp; visual form.</span>
              </span>
            </span>
          </h1>
          <p className={`${styles.subtitle} hero-fade-up`} style={{ "--stagger": 3 } as React.CSSProperties}>
            A working lab housing typography experiments, screen-recorded Photoshop process reels,
            3D motion intros, and interactive CSS type studies.
          </p>
        </div>
      </section>

      {/* Interactive CSS Type Toy */}
      <section className={styles.sectionTight}>
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="badge badge--lime">Interactive CSS Experiment</span>
            <h2>Live Perspective &amp; Tracking Sandbox</h2>
          </div>
          <PlaygroundClient />
        </div>
      </section>

      {/* Recorded Process Timelapses & Motion Intro */}
      <section className="section">
        <div className="container">
          <div className={`${styles.sectionHead} reveal-on-scroll`}>
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Motion &amp; Process Recordings
            </p>
            <h2>Behind the Canvas: Photoshop &amp; Motion Reels</h2>
            <p className={styles.leadMuted}>
              Direct screen recordings and motion title studies from the archive showing how optical
              type slices and perspective shadows are constructed layer by layer.
            </p>
          </div>

          <div className={styles.videosGrid}>
            {labVideos.map((v) => (
              <VideoReelPlayer key={v.src} video={v} />
            ))}
          </div>
        </div>
      </section>

      {/* Experimental Typography & Visual Archive Grid */}
      <section className={styles.darkBand}>
        <div className="container">
          <div className={`${styles.sectionHead} reveal-on-scroll`}>
            <p className="eyebrow" style={{ color: "var(--color-lime)" }}>
              <span className="eyebrow-dot eyebrow-dot--lime" />
              Visual Archive (2021 – 2024)
            </p>
            <h2>Typography, Glitch &amp; Poster Studies</h2>
          </div>

          <div className={styles.galleryGrid}>
            {LAB_GALLERY.map((item) => (
              <figure key={item.src} className={`${styles.expCard} reveal-clip-media`}>
                <div className={styles.expImgWrap}>
                  <img src={item.src} alt={item.title} loading="lazy" />
                </div>
                <figcaption className={styles.expMeta}>
                  <span className={styles.expTag}>{item.tag}</span>
                  <h3>{item.title}</h3>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className={`${styles.wideFeature} scroll-expand-plate`}>
            <img
              src="/assets/projects/creative-lab/space-panoramic.webp"
              alt="Dual-monitor 3840x1080 space astronaut editorial graphic"
              loading="lazy"
            />
            <div className={styles.wideCaption}>
              <span>3840x1080 Panoramic Visual Study</span>
              <strong>Deep Space Editorial Wallpaper Composite</strong>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
