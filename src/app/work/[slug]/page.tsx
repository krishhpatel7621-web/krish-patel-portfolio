import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseStudyGallery from "@/components/CaseStudyGallery";
import ContactCTA from "@/components/ContactCTA";
import { ArrowUpRightIcon } from "@/components/SocialIcons";
import VideoReelPlayer from "@/components/VideoReelPlayer";
import { PROJECTS } from "@/data/projects";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      images: [{ url: project.heroImage }],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const currentIdx = PROJECTS.findIndex((p) => p.slug === slug);
  if (currentIdx === -1) notFound();

  const project = PROJECTS[currentIdx];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumbRow}>
            <Link href="/work" className={styles.backLink}>
              ← Back to Selected Work
            </Link>
            <div className={styles.catBadges}>
              {project.categories.map((cat) => (
                <span key={cat} className="badge badge--lime">
                  {cat}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.titleRow}>
            <div>
              <h1 className={styles.title}>
                <span className="hero-line-clip">
                  <span className="hero-line-inner" style={{ "--stagger": 1 } as React.CSSProperties}>
                    {project.title}
                  </span>
                </span>
              </h1>
              <p className={`${styles.subtitle} hero-fade-up`} style={{ "--stagger": 2 } as React.CSSProperties}>
                {project.subtitle}
              </p>
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--blue hero-fade-up"
                style={{ "--stagger": 2 } as React.CSSProperties}
              >
                <span>Open Live Website</span>
                <ArrowUpRightIcon size={15} />
              </a>
            )}
          </div>

          <div className={`${styles.metaStrip} hero-fade-up`} style={{ "--stagger": 3 } as React.CSSProperties}>
            <div className={styles.metaCell}>
              <span>Client / Context</span>
              <strong>{project.client}</strong>
            </div>
            <div className={styles.metaCell}>
              <span>My Role</span>
              <strong>{project.role}</strong>
            </div>
            <div className={styles.metaCell}>
              <span>Timeline</span>
              <strong>{project.year}</strong>
            </div>
            <div className={styles.metaCell}>
              <span>Toolchain</span>
              <strong>{project.tools.join(" · ")}</strong>
            </div>
          </div>

          <div
            className={`${styles.heroMedia} media-frame hero-media-reveal scroll-expand-plate`}
            style={{ "--stagger": 3, viewTransitionName: `project-hero-${project.slug}` } as React.CSSProperties}
          >
            <img src={project.heroImage} alt={project.heroAlt} loading="eager" />
          </div>
        </div>
      </section>

      <section className={styles.bodySection}>
        <div className="container">
          <div className={styles.caseLayout}>
            <aside className={`${styles.sideNav} sticky-col`}>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Case Study Index
              </p>
              <nav className={styles.anchorList} aria-label="Case study sections">
                <a href="#overview">01 · Overview &amp; Problem</a>
                <a href="#objectives">02 · Objectives &amp; Research</a>
                <a href="#architecture">03 · Flows &amp; System</a>
                <a href="#exploration">04 · Exploration &amp; Responsive</a>
                {project.videos && project.videos.length > 0 && (
                  <a href="#videos">05 · Video &amp; Motion Reels</a>
                )}
                <a href="#visuals">
                  {project.videos && project.videos.length > 0 ? "06" : "05"} · Visual Screens &amp; Assets
                </a>
                <a href="#outcomes">
                  {project.videos && project.videos.length > 0 ? "07" : "06"} · Challenges &amp; Learnings
                </a>
              </nav>
            </aside>

            <div className={styles.mainContent}>
              <div id="overview" className={`${styles.block} reveal-on-scroll`}>
                <span className={styles.blockLabel}>01 · Project Overview</span>
                <h2>Context &amp; Scope</h2>
                <p>{project.overview}</p>

                <div className={styles.calloutLine}>
                  <h3>Problem Statement</h3>
                  <p className="scroll-type-illuminate">{project.problemStatement}</p>
                </div>
              </div>

              <div id="objectives" className={`${styles.block} reveal-on-scroll`}>
                <span className={styles.blockLabel}>02 · Objectives &amp; Research</span>
                <h2>Goals &amp; Discovery</h2>
                <ul className={styles.checkList}>
                  {project.objectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
                <div className={styles.subNote}>
                  <h3>Research &amp; Domain Context</h3>
                  <p>{project.researchAndContext}</p>
                </div>
              </div>

              <div id="architecture" className={`${styles.block} reveal-on-scroll`}>
                <span className={styles.blockLabel}>03 · User Flows &amp; Architecture</span>
                <h2>System Breakdown</h2>
                <div className={styles.flowList}>
                  {project.userFlowsOrSystem.map((item) => (
                    <article key={item.step} className={styles.flowRow}>
                      <span className={styles.flowStep}>{item.step}</span>
                      <div>
                        <h3>{item.label}</h3>
                        <p>{item.detail}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div id="exploration" className={`${styles.block} reveal-on-scroll`}>
                <span className={styles.blockLabel}>04 · Design Exploration &amp; Responsive Craft</span>
                <h2>Visual Iteration &amp; Multi-Viewport Adaptation</h2>
                <p>{project.designExploration}</p>
                <div className={styles.subNote}>
                  <h3>Responsive &amp; Format Strategy</h3>
                  <p>{project.responsiveNotes}</p>
                </div>
              </div>

              {project.videos && project.videos.length > 0 && (
                <div id="videos" className={`${styles.block} reveal-on-scroll`}>
                  <span className={styles.blockLabel}>05 · Interactive Video Previews</span>
                  <h2>Compressed Motion &amp; Reel Showcase</h2>
                  <p>
                    Compressed H.264 previews with custom WebP posters loaded on demand when played.
                  </p>
                  <div className={styles.videoGrid}>
                    {project.videos.map((video) => (
                      <VideoReelPlayer key={video.src} video={video} />
                    ))}
                  </div>
                </div>
              )}

              <div id="visuals" className={styles.block}>
                <span className={styles.blockLabel}>
                  {project.videos && project.videos.length > 0 ? "06" : "05"} · Visual Screens &amp; Deliverables
                </span>
                <h2>Final UI, Wireframes &amp; Archive Exports</h2>
                <p style={{ marginBottom: "1.5rem" }}>
                  Click any visual below to expand full-resolution inspection with keyboard navigation.
                </p>
                <CaseStudyGallery items={project.gallery} />
              </div>

              <div id="outcomes" className={`${styles.block} reveal-on-scroll`}>
                <span className={styles.blockLabel}>
                  {project.videos && project.videos.length > 0 ? "07" : "06"} · Craft, Decisions &amp; Learnings
                </span>
                <h2>Challenges, Implementation &amp; Key Learnings</h2>

                <div className={styles.craftCards}>
                  <div className={styles.craftCard}>
                    <h3>Project Challenge</h3>
                    <p>{project.challenges}</p>
                  </div>
                  <div className={styles.craftCard}>
                    <h3>Design Decisions</h3>
                    <p>{project.designExploration}</p>
                  </div>
                  <div className={styles.craftCard}>
                    <h3>Execution &amp; Format Notes</h3>
                    <p>{project.responsiveNotes}</p>
                  </div>
                </div>

                {project.outcomes.length > 0 && (
                  <div
                    className={`${styles.outcomesLedger} ${
                      project.outcomes.length === 2 ? styles.outcomesTwoCol : ""
                    }`}
                  >
                    {project.outcomes.map((out, i) => (
                      <div key={i} className={styles.outcomeRow}>
                        <span>{out.label}</span>
                        <strong>{out.value}</strong>
                      </div>
                    ))}
                  </div>
                )}

                <div className={styles.subNote}>
                  <h3>Key Learnings</h3>
                  <ul className={styles.checkList}>
                    {project.learnings.map((l, idx) => (
                      <li key={idx}>{l}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.nextSection}>
        <div className="container">
          <Link href={`/work/${nextProject.slug}`} className={styles.nextCard}>
            <div>
              <p className="eyebrow" style={{ color: "var(--color-lime)" }}>
                <span className="eyebrow-dot eyebrow-dot--lime" />
                Next Case Study · {nextProject.index}
              </p>
              <h2 className={styles.nextTitle}>{nextProject.title}</h2>
              <p className={styles.nextSub}>{nextProject.subtitle}</p>
            </div>
            <div className={styles.nextThumb}>
              <img src={nextProject.heroImage} alt={nextProject.heroAlt} loading="lazy" />
            </div>
          </Link>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
