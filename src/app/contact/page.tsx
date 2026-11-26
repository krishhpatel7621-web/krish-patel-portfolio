import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import ScrollRevealWords from "@/components/ScrollRevealWords";
import { ArrowUpRightIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/SocialIcons";
import { CONTACT_CONFIG } from "@/data/contact";
import { ROLE_PILLARS } from "@/data/profile";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Open to full-time opportunities, part-time roles, remote positions, freelance projects and creative collaborations. Connect with Krish Patel via WhatsApp, Email, LinkedIn, or Instagram.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <section className={styles.page}>
      <div className="container">
        <div className={styles.headerBlock}>
          <div className={`${styles.roleStrip} hero-fade-up`} style={{ "--stagger": 0 } as React.CSSProperties}>
            <span className="badge badge--blue">{CONTACT_CONFIG.availabilityBadge}</span>
            {ROLE_PILLARS.map((r) => (
              <span key={r} className="badge badge--lime">
                {r}
              </span>
            ))}
          </div>
          <h1 className={styles.title}>
            <ScrollRevealWords
              text={CONTACT_CONFIG.availabilityHeadline}
              highlightWords={["Together."]}
              highlightClass={styles.blue}
            />
          </h1>
          <p className={`${styles.leadDesc} hero-fade-up`} style={{ "--stagger": 2 } as React.CSSProperties}>
            {CONTACT_CONFIG.availabilityDescription}
          </p>
        </div>

        <div className={styles.grid}>
          {/* Left: Architectural Hairline Channel Ledger */}
          <div className={`${styles.infoCol} hero-fade-up`} style={{ "--stagger": 3 } as React.CSSProperties}>
            <div className={styles.ledger}>
              <h2 className={styles.sectionHeading}>Direct Channels</h2>

              <div className={styles.channelRow}>
                <span className={styles.chLabel}>LinkedIn</span>
                <a
                  href={CONTACT_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`social-pill ${styles.linkedinBtn}`}
                >
                  <LinkedInIcon size={18} />
                  <span>{CONTACT_CONFIG.linkedinDisplay}</span>
                  <ArrowUpRightIcon size={14} />
                </a>
              </div>

              <div className={styles.channelRow}>
                <span className={styles.chLabel}>Email</span>
                <a href={CONTACT_CONFIG.mailtoHref} className={styles.primaryChannel}>
                  {CONTACT_CONFIG.email} ↗
                </a>
              </div>

              <div className={styles.channelRow}>
                <span className={styles.chLabel}>WhatsApp</span>
                <a
                  href={CONTACT_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`social-pill ${styles.whatsappPill}`}
                >
                  <WhatsAppIcon size={18} />
                  <span>{CONTACT_CONFIG.whatsappDisplay}</span>
                  <ArrowUpRightIcon size={14} />
                </a>
              </div>

              <div className={styles.channelRow}>
                <span className={styles.chLabel}>Instagram</span>
                <a
                  href={CONTACT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <InstagramIcon size={17} />
                  <span>{CONTACT_CONFIG.instagramHandle}</span>
                  <ArrowUpRightIcon size={13} />
                </a>
              </div>

              <div className={styles.channelRow}>
                <span className={styles.chLabel}>Location</span>
                <p className={styles.address}>{CONTACT_CONFIG.location}</p>
              </div>
            </div>

            <div className={styles.cardVisual}>
              <img
                src="/assets/brand/krish-card-mockup.webp"
                alt="Krish Patel personal designer business card stationery mockup"
                loading="lazy"
              />
              <span>Krish Patel — Personal brand identity from studio archive</span>
            </div>
          </div>

          {/* Right: Editorial Inquiry Form */}
          <div className={`${styles.formPanel} hero-fade-up`} style={{ "--stagger": 4 } as React.CSSProperties}>
            <h2 className={styles.sectionHeading}>Send an Inquiry</h2>
            <p className={styles.formIntro}>
              Recruiters, hiring teams, agencies, and clients—fill out the brief below to prepare a structured inquiry ready to send via WhatsApp or{" "}
              <a href={CONTACT_CONFIG.mailtoHref}>{CONTACT_CONFIG.email}</a>.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
