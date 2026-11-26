export const CONTACT_CONFIG = {
  name: "Krish Patel",
  email: "kpdesign1301@gmail.com",
  mailtoHref: "mailto:kpdesign1301@gmail.com",
  whatsappDisplay: "+91 9227025524",
  whatsappDigits: "919227025524",
  whatsappUrl: "https://wa.me/919227025524",
  telHref: "tel:+919227025524",
  instagramHandle: "@own_design.krish",
  instagramUrl: "https://www.instagram.com/own_design.krish",
  linkedinUrl: "https://www.linkedin.com/in/patel-krish-bbb306291/",
  linkedinHandle: "patel-krish-bbb306291",
  linkedinDisplay: "linkedin.com/in/patel-krish-bbb306291",
  location: "Gujarat, India",
  portfolioUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://krishpatel.design",
  portfolioDisplay: "krishpatel.design",
  availabilityBadge: "Open to Full-Time, Part-Time, Remote & Freelance",
  availabilityHeadline: "Let's Work Together.",
  availabilityDescription:
    "Open to full-time opportunities, part-time roles, remote positions, freelance projects and creative collaborations. If you have an interesting project or opportunity, let's connect.",
} as const;

export const INQUIRY_TOPICS = [
  "Full-Time Job Opportunity",
  "Part-Time Job Opportunity",
  "Remote Job Opportunity",
  "Freelance Graphic Design",
  "UI/UX Design Project",
  "Website Design & Development",
  "Video Editing & Reels Production",
  "Social Media Management",
  "Branding & Creative Design",
  "General Collaboration",
] as const;

export function buildInquiryMessage(fields: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): string {
  return [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Topic: ${fields.topic}`,
    `Message: ${fields.message}`,
  ].join("\n");
}

export function buildWhatsAppInquiryUrl(messageText: string): string {
  return `${CONTACT_CONFIG.whatsappUrl}?text=${encodeURIComponent(messageText)}`;
}

export function buildMailtoInquiryUrl(topic: string, messageText: string): string {
  const subject = `Portfolio Inquiry — ${topic}`;
  return `${CONTACT_CONFIG.mailtoHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(messageText)}`;
}
