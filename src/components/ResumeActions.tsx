"use client";

import Link from "next/link";
import { ArrowUpRightIcon, LinkedInIcon } from "@/components/SocialIcons";
import { RESUME_CONTACT } from "@/data/resume";
import styles from "@/app/resume/page.module.css";

interface ResumeActionsProps {
  compact?: boolean;
}

export default function ResumeActions({ compact = false }: ResumeActionsProps) {
  return (
    <div className={`${styles.actionsBar} no-print`}>
      <a
        href={RESUME_CONTACT.pdfPath}
        download={RESUME_CONTACT.pdfDownloadName}
        className="btn btn--blue"
      >
        <span>Download Resume (PDF)</span>
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
          <path
            d="M7.5 2V10.5M7.5 10.5L4 7M7.5 10.5L11 7M2.5 12.5H12.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>

      <button type="button" onClick={() => window.print()} className="btn btn--outline">
        Print Resume
      </button>

      {!compact && (
        <>
          <Link href="/work" className="btn btn--outline">
            View Selected Work
          </Link>
          <a
            href={RESUME_CONTACT.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="social-pill"
          >
            <LinkedInIcon size={16} />
            <span>Visit LinkedIn</span>
            <ArrowUpRightIcon size={12} />
          </a>
          <a href={`mailto:${RESUME_CONTACT.email}`} className="btn btn--outline">
            Send Email
          </a>
          <Link href="/contact" className="btn btn--primary">
            <span>Contact Me</span>
            <ArrowUpRightIcon size={13} />
          </Link>
        </>
      )}
    </div>
  );
}
