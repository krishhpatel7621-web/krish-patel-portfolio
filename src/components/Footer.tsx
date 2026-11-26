import Link from "next/link";
import { ArrowUpRightIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/SocialIcons";
import { CONTACT_INFO, EDUCATION, SITE_META } from "@/data/profile";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={`${styles.footer} no-print`}>
      <div className="container">
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <div className={styles.availabilityPill}>
              <span className={styles.pulseDot} aria-hidden="true" />
              <span>{SITE_META.availability}</span>
            </div>
            <p className={styles.tagline}>
              {SITE_META.vibeStatement}
            </p>

            <div className={styles.socialStrip}>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill social-pill--dark"
              >
                <LinkedInIcon size={17} />
                <span>LinkedIn</span>
                <ArrowUpRightIcon size={13} />
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill social-pill--dark"
              >
                <WhatsAppIcon size={17} />
                <span>WhatsApp</span>
                <ArrowUpRightIcon size={13} />
              </a>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill social-pill--dark"
              >
                <InstagramIcon size={17} />
                <span>{CONTACT_INFO.instagramHandle}</span>
                <ArrowUpRightIcon size={13} />
              </a>
            </div>

            <div className={styles.directContacts}>
              <a href={CONTACT_INFO.mailtoHref} className={styles.emailLink}>
                {CONTACT_INFO.email}
              </a>
              <p className={styles.metaText}>
                <a href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp: {CONTACT_INFO.whatsappDisplay}
                </a>{" "}
                · {SITE_META.location}
              </p>
            </div>
          </div>

          <div className={styles.navCols}>
            <div>
              <h2 className={styles.colHeading}>Navigation</h2>
              <ul className={styles.linkList}>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/work">Selected Work</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/expertise">Expertise</Link></li>
                <li><Link href="/experience">Experience</Link></li>
              </ul>
            </div>

            <div>
              <h2 className={styles.colHeading}>Live &amp; Featured</h2>
              <ul className={styles.linkList}>
                <li><Link href="/work/novexa-agency">NOVEXA Agency (Live)</Link></li>
                <li><Link href="/work/sarita-pujari-portfolio">Sarita Pujari (Live)</Link></li>
                <li><Link href="/work/bait-al-anaqah">Bait Al Anaqah UI</Link></li>
                <li><Link href="/work/vraj-vihar-real-engineering">Video Reels Archive</Link></li>
                <li><Link href="/playground">Creative Playground</Link></li>
              </ul>
            </div>

            <div>
              <h2 className={styles.colHeading}>Connect</h2>
              <ul className={styles.linkList}>
                <li><Link href="/contact">Contact Form</Link></li>
                <li><Link href="/resume">Resume &amp; PDF</Link></li>
                <li>
                  <a href={CONTACT_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    LinkedIn Profile ↗
                  </a>
                </li>
                <li>
                  <a href={CONTACT_INFO.instagramUrl} target="_blank" rel="noopener noreferrer">
                    Instagram ↗
                  </a>
                </li>
                <li>
                  <a href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    WhatsApp ({CONTACT_INFO.whatsappDisplay}) ↗
                  </a>
                </li>
                <li>
                  <a href={CONTACT_INFO.mailtoHref}>Email Directly</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.wordmarkRow}>
          <p className={styles.giantWordmark} aria-hidden="true">
            KRISH PATEL<span>®</span>
          </p>
        </div>

        <div className={styles.bottomBar}>
          <p>© {new Date().getFullYear()} Krish Patel. Designed &amp; built from verified studio work.</p>
          <p>{EDUCATION.university} · {EDUCATION.degree}</p>
        </div>
      </div>
    </footer>
  );
}
