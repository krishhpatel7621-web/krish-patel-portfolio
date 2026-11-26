import type { ProjectVideo } from "@/data/projects";
import styles from "./VideoReelPlayer.module.css";

interface VideoReelPlayerProps {
  video: ProjectVideo;
}

export default function VideoReelPlayer({ video }: VideoReelPlayerProps) {
  return (
    <article className={styles.card}>
      <div
        className={`${styles.frame} ${
          video.aspect === "portrait" ? styles.portrait : styles.landscape
        }`}
      >
        <video
          controls
          preload="none"
          playsInline
          poster={video.poster}
          aria-label={video.title}
          className={styles.videoEl}
        >
          <source src={video.src} type="video/mp4" />
          Your browser does not support embedded MP4 playback.
        </video>
      </div>
      <div className={styles.meta}>
        <div className={styles.metaTop}>
          <span className={styles.duration}>{video.duration}</span>
        </div>
        <h3 className={styles.title}>{video.title}</h3>
        <p className={styles.format}>{video.format}</p>
      </div>
    </article>
  );
}
