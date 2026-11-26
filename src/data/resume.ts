import { CONTACT_CONFIG } from "@/data/contact";

export interface ResumeExperienceEntry {
  id: string;
  number: string;
  position: string;
  organization: string;
  duration: string;
  lengthLabel: string;
  description?: string;
  responsibilities: string[];
  tools: string[];
  evidenceLinks?: { label: string; href: string }[];
  certificateDiscrepancy?: {
    uploadedCertDates: string;
    reportedDates: string;
    note: string;
  };
}

export interface ResumeSkillCategory {
  id: string;
  code: string;
  title: string;
  featured?: boolean;
  framing?: string;
  items: string[];
}

export interface ResumeToolGroup {
  category: string;
  items: string[];
}

export interface ResumeLiveWebsite {
  number: string;
  title: string;
  website: string;
  displayUrl: string;
  category: string;
  contribution: string;
  description: string;
  screenshot: string;
  screenshotAlt: string;
  caseStudySlug: string;
}

export interface ResumeSelectedProject {
  slug: string;
  title: string;
  category: string;
  description: string;
  previewImage: string;
  previewAlt: string;
  tools: string[];
}

export const RESUME_PERSONAL = {
  fullName: "KRISH PATEL",
  professionalTitle: "Multidisciplinary Designer & Creative Developer",
  identityLine:
    "UI/UX Designer | Graphic Designer | Video Editor | Social Media Manager | Vibe Coder | Website Builder",
  identityBadges: [
    "UI/UX Designer",
    "Graphic Designer",
    "Video Editor",
    "Social Media Manager",
    "Vibe Coder",
    "Website Builder",
  ],
  summary:
    "I'm Krish Patel, a multidisciplinary designer with four years of offline freelancing experience across UI/UX design, graphic design, video editing and social media management. I combine creative thinking, user-centered design and AI-assisted development to transform ideas into engaging visual content and functional digital experiences.",
  closingMessage:
    "Have an opportunity or an interesting project? Let's connect and create something meaningful.",
} as const;

export const RESUME_CONTACT = {
  name: CONTACT_CONFIG.name,
  email: CONTACT_CONFIG.email,
  phone: CONTACT_CONFIG.whatsappDisplay,
  whatsappUrl: CONTACT_CONFIG.whatsappUrl,
  mailtoHref: CONTACT_CONFIG.mailtoHref,
  location: CONTACT_CONFIG.location,
  instagramHandle: CONTACT_CONFIG.instagramHandle,
  instagramUrl: CONTACT_CONFIG.instagramUrl,
  linkedinUrl: CONTACT_CONFIG.linkedinUrl,
  linkedinDisplay: CONTACT_CONFIG.linkedinDisplay,
  portfolioUrl: CONTACT_CONFIG.portfolioUrl,
  portfolioDisplay: CONTACT_CONFIG.portfolioDisplay,
  pdfPath: "/resume/Krish_Patel_Resume.pdf",
  pdfDownloadName: "Krish_Patel_Resume.pdf",
} as const;

export const RESUME_SNAPSHOT = [
  { label: "Offline Freelancing", value: "4 Years Independent Practice" },
  { label: "UI/UX Internship", value: "MysteryDigiWebs · 1 Month" },
  { label: "Education", value: "B.Tech CSD · CVM University" },
  { label: "Live Web Launches", value: "NOVEXA & Sarita Pujari" },
] as const;

export const RESUME_EXPERIENCE: ResumeExperienceEntry[] = [
  {
    id: "freelance",
    number: "01",
    position: "FREELANCE MULTIDISCIPLINARY DESIGNER & VIDEO EDITOR",
    organization: "Independent Offline Freelancing",
    duration: "4 Years",
    lengthLabel: "Independent Client Practice",
    description:
      "Working independently with clients on creative and digital projects, combining visual design, user experience, video production and social media management.",
    responsibilities: [
      "Created graphic designs and promotional creatives.",
      "Designed visual identities and branding materials.",
      "Developed UI/UX concepts and digital interfaces.",
      "Created website layouts, wireframes and prototypes.",
      "Edited promotional videos, social media reels and commercial content.",
      "Managed social media content and creative publishing workflows.",
      "Created marketing materials and visual communication assets.",
      "Worked directly with clients to understand requirements and deliver creative solutions.",
    ],
    tools: [
      "Adobe Photoshop",
      "Figma",
      "Adobe Premiere Pro",
      "Canva",
      "Social Media Management",
      "Visual Identity",
    ],
    evidenceLinks: [
      { label: "Avance & Commercial Ads", href: "/work/avance-commercial-campaigns" },
      { label: "Vraj Vihar & B&B Reels", href: "/work/vraj-vihar-real-engineering" },
      { label: "Crafttick Branding", href: "/work/crafttick-academic-system" },
    ],
  },
  {
    id: "mysterydigiwebs",
    number: "02",
    position: "UI/UX DESIGN INTERN",
    organization: "MysteryDigiWebs",
    duration: "15 June 2026 – 15 July 2026",
    lengthLabel: "1 Month · Internship",
    description:
      "Contributed UI/UX design, client wireframing, visual styling, and developer collaboration across client website and digital platform tasks.",
    responsibilities: [
      "Designed user interfaces for websites and digital platforms.",
      "Created wireframes and basic prototypes for client requirements.",
      "Assisted in improving user experience and visual design elements.",
      "Worked on layout structuring, color schemes and typography.",
      "Collaborated with developers for design implementation.",
    ],
    tools: ["Figma", "Wireframing", "Prototyping", "Layout & Typography", "Developer Handoff"],
    evidenceLinks: [
      { label: "Bait Al Anaqah UI System", href: "/work/bait-al-anaqah" },
      { label: "Nike Air Commerce UI", href: "/work/nike-sneaker-commerce" },
    ],
    certificateDiscrepancy: {
      uploadedCertDates: "15 May 2026 – 15 June 2026",
      reportedDates: "15 June 2026 – 15 July 2026",
      note: "Date Confirmation Pending: The existing uploaded completion certificate lists 15 May 2026 – 15 June 2026 and does not verify the updated 15 June 2026 – 15 July 2026 dates. An updated certificate is requested before final verification.",
    },
  },
];

export const RESUME_EDUCATION = {
  degree: "Bachelor of Computer Science & Design",
  university: "Charutar Vidya Mandal University (CVM University)",
  college: "G H Patel College of Engineering & Technology (GCET)",
  duration: "June 2023 – June 2027",
} as const;

export const RESUME_SKILLS: ResumeSkillCategory[] = [
  {
    id: "social-media-management",
    code: "D",
    title: "Social Media Management",
    featured: true,
    framing:
      "End-to-end creative and operational execution — uniting visual design, reel editing, content planning, publishing workflows, and ongoing channel consistency without fabricated campaign claims.",
    items: [
      "Social Media Account Management",
      "Social Media Strategy",
      "Content Planning",
      "Content Calendar Creation",
      "Instagram Management",
      "Content Scheduling and Publishing",
      "Social Media Branding",
      "Audience Engagement",
      "Promotional Campaign Coordination",
      "Social Media Content Creation",
      "Basic Performance Monitoring and Analytics",
    ],
  },
  {
    id: "ui-ux-design",
    code: "A",
    title: "UI/UX Design",
    items: [
      "User Interface Design",
      "User Experience Design",
      "Wireframing",
      "Prototyping",
      "User Flows",
      "Layout Design",
      "Typography",
      "Visual Hierarchy",
      "Responsive Design",
      "Interaction Design",
      "Design Systems",
    ],
  },
  {
    id: "graphic-design",
    code: "B",
    title: "Graphic Design",
    items: [
      "Graphic Design",
      "Brand Identity",
      "Logo Design",
      "Social Media Creatives",
      "Promotional Posters",
      "Marketing Materials",
      "Typography",
      "Visual Communication",
      "Product Advertisement Design",
    ],
  },
  {
    id: "video-editing",
    code: "C",
    title: "Video Editing",
    items: [
      "Promotional Video Editing",
      "Instagram Reels",
      "Short-Form Video Content",
      "Commercial Video Editing",
      "Video Storytelling",
      "Motion Typography",
      "Thumbnail Design",
      "Product and Brand Videos",
    ],
  },
  {
    id: "vibe-coding-web",
    code: "E",
    title: "Vibe Coding & Website Building",
    items: [
      "AI-Assisted Development",
      "Vibe Coding",
      "Website Building",
      "Responsive Website Design",
      "Frontend Development",
      "Design-to-Code Workflow",
      "Creative Web Experiences",
      "Prompt Engineering",
    ],
  },
  {
    id: "branding-identity",
    code: "F",
    title: "Branding & Visual Identity",
    items: [
      "Logo Systems",
      "Brand Identity",
      "Marketing Collateral",
      "Visual Guidelines",
      "Brand Communication",
    ],
  },
];

export const RESUME_TOOLS: ResumeToolGroup[] = [
  {
    category: "Design",
    items: ["Figma", "Adobe Photoshop", "Canva"],
  },
  {
    category: "Video",
    items: ["Adobe Premiere Pro"],
  },
  {
    category: "Development",
    items: ["VS Code", "React", "Next.js", "TypeScript", "CSS"],
  },
  {
    category: "AI-Assisted Workflow",
    items: ["AI-assisted coding tools", "Prompt Engineering", "Vibe Coding"],
  },
];

export const RESUME_VIBE_CODING_INTRO =
  "I use AI-assisted coding and vibe coding to transform creative ideas and designs into functional, responsive digital websites.";

export const RESUME_LIVE_WEBSITES: ResumeLiveWebsite[] = [
  {
    number: "PROJECT 01",
    title: "NOVEXA AGENCY",
    website: "https://novexaagency.com/",
    displayUrl: "novexaagency.com",
    category: "Website Building / Creative Development",
    contribution: "UI/UX direction, responsive layout structure, and AI-assisted vibe coding build.",
    description:
      "Live creative & digital agency website uniting editorial headline typography, curated Selected Work modules, and responsive inquiry pathways.",
    screenshot: "/assets/projects/live-sites/novexa-desktop-hero.webp",
    screenshotAlt: "NOVEXA Agency live production website desktop view",
    caseStudySlug: "novexa-agency",
  },
  {
    number: "PROJECT 02",
    title: "SARITA PUJARI PORTFOLIO",
    website: "https://sarita-pujari-portfolio.vercel.app/",
    displayUrl: "sarita-pujari-portfolio.vercel.app",
    category: "Website Building / Creative Development",
    contribution: "UI/UX design translation and responsive frontend implementation via vibe coding.",
    description:
      "Live bespoke fashion and garment design portfolio tailored for clear collection storytelling, mobile responsiveness, and refined gallery pacing.",
    screenshot: "/assets/projects/live-sites/sarita-desktop-hero.webp",
    screenshotAlt: "Sarita Pujari fashion designer live portfolio website",
    caseStudySlug: "sarita-pujari-portfolio",
  },
];

export const RESUME_SELECTED_PROJECTS: ResumeSelectedProject[] = [
  {
    slug: "bait-al-anaqah",
    title: "Bait Al Anaqah — Bespoke Tailoring UI/UX System",
    category: "UI/UX Design",
    description:
      "Multi-screen dark luxury tailoring web platform featuring service navigation, Email/Phone auth modals, and responsive mobile drawer flows.",
    previewImage: "/assets/projects/bait-al-anaqah/hero-dark.webp",
    previewAlt: "Bait Al Anaqah luxury tailoring web UI screen",
    tools: ["Adobe Photoshop", "UI Layout", "Prototyping"],
  },
  {
    slug: "nike-sneaker-commerce",
    title: "Nike Air Commerce UI — Mobile & Web Concept",
    category: "UI/UX Design & Web Design",
    description:
      "Dual-platform e-commerce exploration pairing an iOS Air Max shopping app interface with a high-contrast desktop product hero.",
    previewImage: "/assets/projects/nike-commerce/mobile-showcase.webp",
    previewAlt: "Nike Air Max iOS mobile commerce interface",
    tools: ["Figma", "Adobe Photoshop", "Mobile UI"],
  },
  {
    slug: "sundari-jewelry-commercials",
    title: "Sundari & Jija Fashion — 4K Commercial Reels",
    category: "Video Editing",
    description:
      "4K bridal jewellery commercials, showroom unboxing films, and fashion couture reels edited with natural highlight grading and beat-matched cuts.",
    previewImage: "/assets/videos/jewelry-cinematic-reel-poster.webp",
    previewAlt: "Sundari bridal jewellery 4K commercial frame",
    tools: ["Adobe Premiere Pro", "4K Color Grading", "Reel Editing"],
  },
  {
    slug: "vraj-vihar-real-engineering",
    title: "Vraj Vihar, Real Engineering & B&B Café Reels",
    category: "Video Editing & Social Media Creatives",
    description:
      "Aerial real-estate reels, civil-engineering explainers, and festival QSR combo promos enhanced with Gujarati kinetic captions and custom thumbnails.",
    previewImage: "/assets/videos/real-engineering-reel-poster.webp",
    previewAlt: "Real Engineering vertical explainer thumbnail",
    tools: ["Adobe Premiere Pro", "Adobe Photoshop", "Kinetic Captions"],
  },
  {
    slug: "crafttick-academic-system",
    title: "Crafttick — Brand Identity & Print Collateral",
    category: "Branding & Graphic Design",
    description:
      "Complete EdTech visual identity including emblem design, business stationery, and a 9-subject colour-coded academic revision bookmark system.",
    previewImage: "/assets/projects/crafttick/stationery-card.webp",
    previewAlt: "Crafttick EdTech brand stationery mockup",
    tools: ["Adobe Photoshop", "Brand Identity", "Print Layout"],
  },
  {
    slug: "avance-commercial-campaigns",
    title: "Avance Skincare & Studio Product Campaigns",
    category: "Graphic Design & Social Media Creatives",
    description:
      "Multi-format digital ad creatives and dramatic composite visuals crafted for skincare social feeds and studio product campaigns.",
    previewImage: "/assets/projects/commercial-campaigns/casio-watch-composite.webp",
    previewAlt: "Commercial product photo manipulation poster",
    tools: ["Adobe Photoshop", "Canva", "Social Ad Creatives"],
  },
];
