import type { Metadata } from "next";
import Link from "next/link";
import ResumeActions from "@/components/ResumeActions";
import ScrollRevealWords from "@/components/ScrollRevealWords";
import { ArrowUpRightIcon, InstagramIcon, LinkedInIcon } from "@/components/SocialIcons";
import {
  RESUME_CONTACT,
  RESUME_EDUCATION,
  RESUME_EXPERIENCE,
  RESUME_LIVE_WEBSITES,
  RESUME_PERSONAL,
  RESUME_SELECTED_PROJECTS,
  RESUME_SKILLS,
  RESUME_SNAPSHOT,
  RESUME_TOOLS,
  RESUME_VIBE_CODING_INTRO,
} from "@/data/resume";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Resume — Multidisciplinary Designer & Creative Developer",
  description:
    "Recruiter-ready curriculum vitae and ATS PDF for Krish Patel — 4 years offline freelancing, UI/UX internship at MysteryDigiWebs, Social Media Management, Video Editing, and Vibe Coding.",
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  const socialMediaSkill = RESUME_SKILLS.find((s) => s.featured);
  const coreSkillGroups = RESUME_SKILLS.filter((s) => !s.featured);

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Top Interactive Recruiter Introduction Band */}
        <header className={styles.heroBand}>
          <div className={`${styles.topMetaRow} hero-fade-up`} style={{ "--stagger": 0 } as React.CSSProperties}>
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Curriculum Vitae · Portfolio &amp; Verified Capabilities
            </p>
            <span className={styles.locationBadge}>{RESUME_CONTACT.location}</span>
          </div>

          <div className={styles.titleBlock}>
            <h1 className={styles.nameTitle}>
              <span className="hero-brand-reveal">
                <span className="hero-brand-inner">{RESUME_PERSONAL.fullName}</span>
              </span>
            </h1>
            <p className={styles.roleHeadline}>
              <ScrollRevealWords
                text={RESUME_PERSONAL.professionalTitle}
                highlightWords={["Creative", "Developer"]}
                highlightClass={styles.blueAccent}
              />
            </p>
            <div className={`${styles.identityPills} hero-fade-up`} style={{ "--stagger": 2 } as React.CSSProperties}>
              {RESUME_PERSONAL.identityBadges.map((badge) => (
                <span key={badge} className={styles.identityTag}>
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className={`${styles.summarySplit} hero-fade-up`} style={{ "--stagger": 3 } as React.CSSProperties}>
            <div className={styles.summaryBox}>
              <h2 className={styles.microSectionLabel}>Professional Summary</h2>
              <p className={styles.summaryText}>{RESUME_PERSONAL.summary}</p>
            </div>

            {/* Scannable 30-Second Snapshot Grid */}
            <div className={styles.snapshotGrid} aria-label="Quick profile highlights">
              {RESUME_SNAPSHOT.map((item) => (
                <div key={item.label} className={styles.snapshotCell}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* Recruiter Action Bar */}
          <div className={`${styles.toolbarWrap} hero-fade-up`} style={{ "--stagger": 4 } as React.CSSProperties}>
            <ResumeActions />
          </div>

          {/* Clickable Verified Contact Strip */}
          <div className={`${styles.contactRibbon} hero-fade-up`} style={{ "--stagger": 5 } as React.CSSProperties}>
            <a href={RESUME_CONTACT.mailtoHref} className={styles.contactItem}>
              <span className={styles.contactKey}>Email</span>
              <strong>{RESUME_CONTACT.email} ↗</strong>
            </a>
            <a
              href={RESUME_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactItem}
            >
              <span className={styles.contactKey}>WhatsApp</span>
              <strong>{RESUME_CONTACT.phone} ↗</strong>
            </a>
            <a
              href={RESUME_CONTACT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactItem}
            >
              <span className={styles.contactKey}>LinkedIn</span>
              <strong className={styles.inlineSocial}>
                <LinkedInIcon size={14} />
                <span>{RESUME_CONTACT.linkedinDisplay}</span>
                <ArrowUpRightIcon size={12} />
              </strong>
            </a>
            <a
              href={RESUME_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactItem}
            >
              <span className={styles.contactKey}>Instagram</span>
              <strong className={styles.inlineSocial}>
                <InstagramIcon size={14} />
                <span>{RESUME_CONTACT.instagramHandle}</span>
                <ArrowUpRightIcon size={12} />
              </strong>
            </a>
            <Link href="/" className={styles.contactItem}>
              <span className={styles.contactKey}>Portfolio</span>
              <strong>{RESUME_CONTACT.portfolioDisplay} →</strong>
            </Link>
          </div>
        </header>

        {/* Main Printable Resume Document Flow */}
        <div className={styles.resumeDocument}>
          {/* 1. Professional Experience Timeline */}
          <section className={styles.sectionBlock} aria-labelledby="resume-experience-heading">
            <div className={styles.sectionHeaderRow}>
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  01 / Experience Timeline
                </p>
                <h2 id="resume-experience-heading" className={styles.sectionHeading}>
                  Professional Experience
                </h2>
              </div>
              <span className={styles.sectionNote}>
                4 Years Freelance · 1-Month UI/UX Internship
              </span>
            </div>

            <div className={styles.timelineShell}>
              <div className={styles.timelineTrack} aria-hidden="true">
                <div className={`${styles.timelineTrackFill} timeline-spine-fill`} />
              </div>

              <div className={styles.timelineList}>
                {RESUME_EXPERIENCE.map((exp) => (
                  <article key={exp.id} className={`${styles.expCard} reveal-curtain`}>
                    <div className={styles.timelineNode} aria-hidden="true" />

                    <div className={styles.expHeader}>
                      <div className={styles.expTitleGroup}>
                        <span className={styles.expNumber}>EXPERIENCE {exp.number}</span>
                        <h3 className={styles.expRole}>{exp.position}</h3>
                        <p className={styles.expOrg}>{exp.organization}</p>
                      </div>
                      <div className={styles.expDurationCol}>
                        <span className={styles.expDurationBadge}>{exp.duration}</span>
                        <span className={styles.expLength}>{exp.lengthLabel}</span>
                      </div>
                    </div>

                    {exp.description && <p className={styles.expDesc}>{exp.description}</p>}

                    <div className={styles.expRespWrap}>
                      <h4 className={styles.subLabel}>Key Responsibilities &amp; Scope</h4>
                      <ul className={styles.bulletGrid}>
                        {exp.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    {exp.certificateDiscrepancy && (
                      <div className={styles.discrepancyBox} role="note">
                        <div className={styles.discrepancyTop}>
                          <span className={styles.discrepancyBadge}>
                            Certificate Confirmation Notice
                          </span>
                          <span className={styles.discrepancyDates}>
                            Uploaded Document: {exp.certificateDiscrepancy.uploadedCertDates} · Instructed:{" "}
                            {exp.certificateDiscrepancy.reportedDates}
                          </span>
                        </div>
                        <p>{exp.certificateDiscrepancy.note}</p>
                      </div>
                    )}

                    <div className={styles.expFooter}>
                      <div className={styles.skillTagRow}>
                        {exp.tools.map((t) => (
                          <span key={t} className={styles.skillTag}>
                            {t}
                          </span>
                        ))}
                      </div>
                      {exp.evidenceLinks && (
                        <div className={`${styles.evidenceRow} no-print`}>
                          <span className={styles.evidenceLabel}>Supporting Samples:</span>
                          {exp.evidenceLinks.map((ev) => (
                            <Link key={ev.href} href={ev.href} className={styles.evidenceLink}>
                              {ev.label} →
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 2. Education Section */}
          <section className={styles.sectionBlock} aria-labelledby="resume-education-heading">
            <div className={styles.sectionHeaderRow}>
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  02 / Academic Background
                </p>
                <h2 id="resume-education-heading" className={styles.sectionHeading}>
                  Education
                </h2>
              </div>
            </div>

            <div className={`${styles.eduBanner} reveal-on-scroll`}>
              <div className={styles.eduMain}>
                <span className="badge badge--lime">Undergraduate Program</span>
                <h3 className={styles.eduDegree}>{RESUME_EDUCATION.degree}</h3>
                <p className={styles.eduUniversity}>{RESUME_EDUCATION.university}</p>
                <p className={styles.eduCollege}>{RESUME_EDUCATION.college}</p>
              </div>
              <div className={styles.eduRight}>
                <span className={styles.eduDurationLabel}>Duration</span>
                <strong className={styles.eduDuration}>{RESUME_EDUCATION.duration}</strong>
              </div>
            </div>
          </section>

          {/* 3. Dedicated Social Media Management Highlight + Core Professional Skills */}
          <section className={styles.sectionBlock} aria-labelledby="resume-skills-heading">
            <div className={styles.sectionHeaderRow}>
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  03 / Capabilities Matrix
                </p>
                <h2 id="resume-skills-heading" className={styles.sectionHeading}>
                  Social Media Management &amp; Core Skills
                </h2>
              </div>
            </div>

            {/* Dedicated Section D: Social Media Management */}
            {socialMediaSkill && (
              <div className={`${styles.socialSpotlight} reveal-curtain`}>
                <div className={styles.socialLeft}>
                  <span className={styles.spotlightBadge}>
                    Dedicated Capability · Section {socialMediaSkill.code}
                  </span>
                  <h3 className={styles.spotlightTitle}>{socialMediaSkill.title}</h3>
                  <p className={styles.spotlightCopy}>{socialMediaSkill.framing}</p>
                </div>
                <div className={styles.socialRight}>
                  <div className={styles.spotlightGrid}>
                    {socialMediaSkill.items.map((item) => (
                      <span key={item} className={styles.spotlightPill}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Categories A, B, C, E, F */}
            <div className={styles.skillsMatrix}>
              {coreSkillGroups.map((group) => (
                <div key={group.id} className={`${styles.skillCard} reveal-on-scroll`}>
                  <div className={styles.skillCardHead}>
                    <span className={styles.skillCode}>{group.code}.</span>
                    <h3 className={styles.skillGroupTitle}>{group.title}</h3>
                  </div>
                  <div className={styles.skillTagRow}>
                    {group.items.map((skill) => (
                      <span key={skill} className={styles.skillTag}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Tools & Technologies */}
          <section className={styles.sectionBlock} aria-labelledby="resume-tools-heading">
            <div className={styles.sectionHeaderRow}>
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  04 / Production Stack
                </p>
                <h2 id="resume-tools-heading" className={styles.sectionHeading}>
                  Tools &amp; Technologies
                </h2>
              </div>
            </div>

            <div className={`${styles.toolsGrid} reveal-on-scroll`}>
              {RESUME_TOOLS.map((group) => (
                <div key={group.category} className={styles.toolGroupCard}>
                  <h3 className={styles.toolCategoryHeading}>{group.category}</h3>
                  <ul className={styles.toolList}>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Vibe Coding & Live Website Projects (Project Showcase, Separate From Employment) */}
          <section className={styles.sectionBlock} aria-labelledby="resume-websites-heading">
            <div className={styles.sectionHeaderRow}>
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  05 / Completed Website Projects
                </p>
                <h2 id="resume-websites-heading" className={styles.sectionHeading}>
                  Vibe Coding &amp; Live Website Builds
                </h2>
                <p className={styles.sectionIntro}>{RESUME_VIBE_CODING_INTRO}</p>
              </div>
            </div>

            <div className={styles.liveSitesGrid}>
              {RESUME_LIVE_WEBSITES.map((site) => (
                <article key={site.caseStudySlug} className={`${styles.liveSiteCard} reveal-curtain`}>
                  <div className={styles.liveThumbWrap}>
                    <img
                      src={site.screenshot}
                      alt={site.screenshotAlt}
                      loading="lazy"
                      className={`${styles.liveThumb} reveal-clip-media`}
                    />
                  </div>
                  <div className={styles.liveCardBody}>
                    <div className={styles.liveCardMeta}>
                      <span className={styles.liveNumber}>{site.number}</span>
                      <span className="badge badge--lime">{site.category}</span>
                    </div>
                    <h3 className={styles.liveTitle}>{site.title}</h3>
                    <p className={styles.liveDesc}>{site.description}</p>
                    <p className={styles.liveContrib}>
                      <strong>Contribution:</strong> {site.contribution}
                    </p>
                    <div className={styles.liveActions}>
                      <a
                        href={site.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--blue"
                      >
                        <span>Visit Live Website ({site.displayUrl})</span>
                        <ArrowUpRightIcon size={13} />
                      </a>
                      <Link href={`/work/${site.caseStudySlug}`} className={styles.caseLink}>
                        Case Study →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 6. Selected Creative Projects Showcase */}
          <section className={styles.sectionBlock} aria-labelledby="resume-projects-heading">
            <div className={styles.sectionHeaderRow}>
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  06 / Creative Work Evidence
                </p>
                <h2 id="resume-projects-heading" className={styles.sectionHeading}>
                  Selected Creative Projects
                </h2>
              </div>
              <Link href="/work" className={`${styles.allWorkLink} no-print`}>
                Explore Full Work Archive →
              </Link>
            </div>

            <div className={styles.selectedGrid}>
              {RESUME_SELECTED_PROJECTS.map((proj) => (
                <article key={proj.slug} className={`${styles.projCard} reveal-on-scroll`}>
                  <Link href={`/work/${proj.slug}`} className={styles.projMediaLink}>
                    <img
                      src={proj.previewImage}
                      alt={proj.previewAlt}
                      loading="lazy"
                      className={styles.projImg}
                    />
                  </Link>
                  <div className={styles.projBody}>
                    <span className={styles.projCat}>{proj.category}</span>
                    <h3 className={styles.projTitle}>
                      <Link href={`/work/${proj.slug}`}>{proj.title}</Link>
                    </h3>
                    <p className={styles.projDesc}>{proj.description}</p>
                    <div className={styles.projFooter}>
                      <div className={styles.projTools}>
                        {proj.tools.map((tool) => (
                          <span key={tool} className={styles.miniTool}>
                            {tool}
                          </span>
                        ))}
                      </div>
                      <Link href={`/work/${proj.slug}`} className={styles.caseLink}>
                        View Case Study →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Bottom Recruiter Invitation Banner */}
        <footer className={`${styles.closingBanner} no-print reveal-on-scroll`}>
          <div className={styles.closingContent}>
            <p className="eyebrow" style={{ color: "var(--color-lime)" }}>
              <span className="eyebrow-dot eyebrow-dot--lime" />
              Next Step · Hiring &amp; Collaboration
            </p>
            <h2 className={styles.closingHeading}>{RESUME_PERSONAL.closingMessage}</h2>
          </div>
          <ResumeActions />
        </footer>
      </div>
    </div>
  );
}
