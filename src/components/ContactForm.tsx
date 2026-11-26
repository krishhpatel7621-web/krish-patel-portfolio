"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRightIcon, MailIcon, WhatsAppIcon } from "@/components/SocialIcons";
import {
  buildInquiryMessage,
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
  CONTACT_CONFIG,
  INQUIRY_TOPICS,
} from "@/data/contact";
import styles from "./ContactForm.module.css";

interface PreparedInquiry {
  name: string;
  email: string;
  topic: string;
  message: string;
  formattedMessage: string;
  whatsappHref: string;
  mailtoHref: string;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [validationError, setValidationError] = useState("");
  const [isPreparing, setIsPreparing] = useState(false);
  const [prepared, setPrepared] = useState<PreparedInquiry | null>(null);
  const [selectedChannel, setSelectedChannel] = useState<"none" | "whatsapp" | "email">("none");
  const [copiedMessage, setCopiedMessage] = useState(false);

  const validateFields = (): string | null => {
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanTopic = topic.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(cleanEmail)) {
      return "Please enter a valid email address so Krish can reply.";
    }
    if (!cleanTopic) {
      return "Please select a topic or opportunity type.";
    }
    if (cleanMsg.length < 10) {
      return "Please enter a brief message describing the role, project, or collaboration (at least 10 characters).";
    }
    return null;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const error = validateFields();
    if (error) {
      setValidationError(error);
      return;
    }

    setValidationError("");
    setIsPreparing(true);

    const payload = {
      name: name.trim(),
      email: email.trim(),
      topic: topic.trim(),
      message: message.trim(),
    };
    const formattedMessage = buildInquiryMessage(payload);

    setPrepared({
      ...payload,
      formattedMessage,
      whatsappHref: buildWhatsAppInquiryUrl(formattedMessage),
      mailtoHref: buildMailtoInquiryUrl(payload.topic, formattedMessage),
    });
    setSelectedChannel("none");
    setCopiedMessage(false);
    setIsPreparing(false);
  };

  const handleCopyPrepared = async () => {
    if (!prepared) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(prepared.formattedMessage);
      } else {
        throw new Error("Clipboard API unavailable");
      }
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2600);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = prepared.formattedMessage;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2600);
    }
  };

  if (prepared) {
    return (
      <div className={styles.deliveryPanel} role="region" aria-label="Prepared Inquiry Delivery Options">
        <div className={styles.deliveryTop}>
          <span className="badge badge--lime">Step 2 · Choose Delivery App</span>
          <h3 className={styles.deliveryTitle}>Your inquiry is ready!</h3>
          <p className={styles.deliverySubtitle}>Choose how you would like to send it:</p>
        </div>

        <div className={styles.deliveryOptions}>
          <a
            href={prepared.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setSelectedChannel("whatsapp")}
            className={`${styles.channelChoice} ${styles.choiceWhatsapp}`}
          >
            <div className={styles.choiceLeft}>
              <span className={styles.choiceIcon}>
                <WhatsAppIcon size={20} />
              </span>
              <div>
                <strong>Option 1 — Send via WhatsApp</strong>
                <span>
                  Opens WhatsApp ({CONTACT_CONFIG.whatsappDisplay}) with your full message pre-filled
                </span>
              </div>
            </div>
            <ArrowUpRightIcon size={16} />
          </a>

          <a
            href={prepared.mailtoHref}
            onClick={() => setSelectedChannel("email")}
            className={`${styles.channelChoice} ${styles.choiceEmail}`}
          >
            <div className={styles.choiceLeft}>
              <span className={styles.choiceIcon}>
                <MailIcon size={20} />
              </span>
              <div>
                <strong>Option 2 — Send via Email</strong>
                <span>
                  Opens your mail app to {CONTACT_CONFIG.email} with subject &ldquo;Portfolio Inquiry —{" "}
                  {prepared.topic}&rdquo;
                </span>
              </div>
            </div>
            <ArrowUpRightIcon size={16} />
          </a>
        </div>

        <div className={styles.honestNotice} role="status" aria-live="polite">
          {selectedChannel === "whatsapp" ? (
            <p>
              <strong>WhatsApp link opened:</strong> Press <strong>Send</strong> inside WhatsApp to
              complete delivery. If WhatsApp did not open on your device, copy the message below and
              send it directly to {CONTACT_CONFIG.whatsappDisplay}.
            </p>
          ) : selectedChannel === "email" ? (
            <p>
              <strong>Email draft prepared:</strong> Press <strong>Send</strong> inside your email
              application to deliver your message. If your mail app did not open, copy the message
              below and email <strong>{CONTACT_CONFIG.email}</strong> directly.
            </p>
          ) : (
            <p>
              Selecting WhatsApp or Email opens your chosen app with your message pre-filled — press{" "}
              <strong>Send</strong> inside that application to complete delivery.
            </p>
          )}
        </div>

        <div className={styles.previewCard}>
          <div className={styles.previewHead}>
            <span>Prepared Inquiry Message</span>
            <button type="button" onClick={handleCopyPrepared} className={styles.copyBtn}>
              {copiedMessage ? "Copied Message ✓" : "Copy Message"}
            </button>
          </div>
          <pre className={styles.previewBody}>{prepared.formattedMessage}</pre>
        </div>

        <div className={styles.deliveryFooter}>
          <button
            type="button"
            onClick={() => setPrepared(null)}
            className="btn btn--outline"
          >
            ← Back &amp; Edit Inquiry
          </button>
          <a href={CONTACT_CONFIG.mailtoHref} className={styles.directFallbackLink}>
            Direct email: {CONTACT_CONFIG.email}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <div className={styles.fieldGrid}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Your Name *</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Recruiter, Founder, or Collaborator Name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (validationError) setValidationError("");
            }}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-email">Email Address *</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (validationError) setValidationError("");
            }}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-type">Topic / Opportunity *</label>
        <select
          id="contact-type"
          name="topic"
          required
          value={topic}
          onChange={(e) => {
            setTopic(e.target.value);
            if (validationError) setValidationError("");
          }}
        >
          {INQUIRY_TOPICS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message">Message *</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder="Tell me about the job role, project scope, remote collaboration, or timeline..."
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (validationError) setValidationError("");
          }}
        />
      </div>

      {validationError && (
        <div className={styles.errorBox} role="alert">
          {validationError}
        </div>
      )}

      <div className={styles.submitRow}>
        <button type="submit" disabled={isPreparing} className="btn btn--blue">
          {isPreparing ? "Preparing Inquiry..." : "Send Inquiry"}
        </button>
        <span className={styles.formNote}>
          Prepares your message for WhatsApp or Email on the next step.
        </span>
      </div>
    </form>
  );
}
