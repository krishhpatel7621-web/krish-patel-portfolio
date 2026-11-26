"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRightIcon, LinkedInIcon } from "@/components/SocialIcons";
import { CONTACT_INFO } from "@/data/profile";
import styles from "./ContactCTA.module.css";

export default function ContactCTA() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <div className={`${styles.editorialBand} reveal-curtain`}>
          <div className={styles.topRow}>
            <span className="badge badge--lime">{CONTACT_INFO.address} · Open to Full-Time, Part-Time, Remote &amp; Freelance</span>
            <span className={styles.monoNote}>Charutar Vidya Mandal University · Class of 2027</span>
          </div>

          <h2 className={styles.headline}>
            Have an opportunity or an interesting idea?{" "}
            <span className={styles.highlight}>Let&apos;s create something meaningful.</span>
          </h2>

          <div className={styles.actionsRow}>
            <Link href="/contact" className="btn btn--blue">
              <span>Start a Conversation</span>
              <ArrowUpRightIcon size={15} />
            </Link>

            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <LinkedInIcon size={17} />
              <span>LinkedIn</span>
              <ArrowUpRightIcon size={13} />
            </a>

            <button type="button" onClick={copyEmail} className="btn btn--outline">
              <span>{copied ? `Copied: ${CONTACT_INFO.email}` : "Copy Email"}</span>
            </button>

            <Link href="/resume" className={styles.inlineLink}>
              View Resume &amp; PDF →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
