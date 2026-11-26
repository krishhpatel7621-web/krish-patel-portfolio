import type { Metadata } from "next";
import Link from "next/link";
import ContactCTA from "@/components/ContactCTA";
import { EDUCATION, EXPERIENCE_LIST } from "@/data/profile";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Experience & Education",
  description:
    "Four years of independent offline freelancing, UI/UX Design Internship at MysteryDigiWebs (15 June – 15 July 2026), and Charutar Vidya Mandal University education.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <p className="eyebrow hero-fade-up" style={{ "--stagger": 0 } as React.CSSProperties}>
            <span className="eyebrow-dot" />
            Verified Experience &amp; Academic Background
          </p>
          <h1 className={styles.title}>
            <span className="hero-line-clip">
              <span className="hero-line-inner" style={{ "--stagger": 1 } as React.CSSProperties}>
                UI/UX internship, vibe coding
              </span>
            </span>
            <span className="hero-line-clip">
              <span className="hero-line-inner" style={{ "--stagger": 2 } as React.CSSProperties}>
                &amp; <span className={styles.blue}>CVM University</span> study.
              </span>
            </span>
          </h1>
          <p className={`${styles.subtitle} hero-fade-up`} style={{ "--stagger": 3 } as React.CSSProperties}>
            Documented industry experience at MysteryDigiWebs alongside ongoing B.Tech studies in
            Computer Science &amp; Design at Charutar Vidya Mandal University.
          </p>
        </div>
      </section>

      <section className={styles.timelineSection}>
        <div className="container">
          <div className={styles.layout}>
            {/* Left Sticky Education Monograph */}
            <aside className={`${styles.eduPanel} sticky-col hero-fade-up`} style={{ "--stagger": 3 } as React.CSSProperties}>
              <span className="badge badge--lime">Education</span>
              <h2 className={styles.eduDegree}>{EDUCATION.degree}</h2>
              <p className={styles.eduUni}>{EDUCATION.university}</p>
              <p className={styles.eduCollege}>{EDUCATION.collegeNote}</p>
              <div className={styles.eduPeriod}>{EDUCATION.period}</div>

              <ul className={styles.eduList}>
                {EDUCATION.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>

              <div className={styles.eduProof}>
                <img
                  src="/assets/projects/client-print-collateral/gcet-kargil-war.webp"
                  alt="GCET CVM University Kargil War event poster designed by Krish Patel"
                  loading="lazy"
                />
                <span>Institutional poster crafted for GCET (CVM University)</span>
              </div>
            </aside>

            {/* Right Animated Spine Experience Timeline */}
            <div className={styles.timelineWrap}>
              <div className={styles.spineTrack} aria-hidden="true">
                <div className={`${styles.spineFill} timeline-spine-fill`} />
              </div>

              <div className={styles.expStack}>
                {EXPERIENCE_LIST.map((exp, idx) => (
                  <article
                    key={exp.id}
                    className={`${styles.expEntry} ${idx === 0 ? "hero-fade-up" : "reveal-curtain"}`}
                    style={idx === 0 ? ({ "--stagger": 4 } as React.CSSProperties) : undefined}
                  >
                    <div className={styles.timelineNode} aria-hidden="true" />
                    <div className={styles.expHeader}>
                      <div className={styles.expBadges}>
                        <span className={styles.expIndex}>0{idx + 1}</span>
                        <span className="badge badge--blue">{exp.durationBadge || exp.type}</span>
                      </div>
                      <span className={styles.periodText}>{exp.period}</span>
                    </div>

                    <h2 className={styles.expRole}>{exp.role}</h2>
                    <p className={styles.expOrg}>
                      {exp.organization}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </p>
                    <p className={styles.expSummary}>{exp.summary}</p>

                    <div className={styles.respBox}>
                      <h3>Work &amp; Responsibilities</h3>
                      <ul className={styles.respList}>
                        {exp.responsibilities.map((item, rIdx) => (
                          <li key={rIdx}>{item.text}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Certificate Verification Panel for MysteryDigiWebs */}
                    {exp.certificate && (
                      <div className={styles.certPanel}>
                        <div className={styles.certTop}>
                          <div>
                            <span className={styles.certBadge}>
                              {exp.certificate.verifiedByCertificate
                                ? "✓ Certificate Verified"
                                : "Certificate Date Update Pending"}
                            </span>
                            <h4>{exp.certificate.title}</h4>
                          </div>
                          <span className={styles.certDate}>{exp.certificate.issueDate}</span>
                        </div>
                        <p className={styles.certIssuer}>
                          Issuer: <strong>{exp.certificate.issuer}</strong> · {exp.certificate.address}
                        </p>
                        {!exp.certificate.verifiedByCertificate && (
                          <p className={styles.certNote}>
                            Note: Uploaded completion certificate lists 15 May 2026 – 15 June 2026 and does not verify the updated 15 June 2026 – 15 July 2026 dates; an updated certificate has been requested.
                          </p>
                        )}
                      </div>
                    )}

                    <div className={styles.expFooter}>
                      <div className={styles.toolsWrap}>
                        {exp.tools.map((tool) => (
                          <span key={tool} className="badge">
                            {tool}
                          </span>
                        ))}
                      </div>
                      {exp.evidenceSlug && (
                        <Link href={`/work/${exp.evidenceSlug}`} className={styles.evidenceLink}>
                          Inspect Related Work →
                        </Link>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
