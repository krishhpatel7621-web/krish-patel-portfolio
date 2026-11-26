import { CONTACT_CONFIG } from "@/data/contact";

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  durationBadge?: string;
  type: "Internship" | "Freelance" | "Education";
  summary: string;
  responsibilities: { text: string }[];
  tools: string[];
  evidenceSlug?: string;
  certificate?: {
    title: string;
    issuer: string;
    issueDate: string;
    address: string;
    verifiedByCertificate: boolean;
    pdfAvailable: boolean;
  };
}

export interface ExpertiseTrack {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  tools: string[];
  featuredSlugs: string[];
  previewImage: string;
  previewAlt: string;
}

export const ROLE_PILLARS = [
  "UI/UX Designer",
  "Graphic Designer",
  "Video Editor",
  "Social Media Manager",
  "Vibe Coder",
  "Website Builder",
];

export const SITE_META = {
  brand: "KRISH PATEL®",
  name: "Krish Patel",
  positioning:
    "UI/UX Designer · Graphic Designer · Video Editor · Vibe Coder · Website Builder · Creative Developer",
  headline: "Designing ideas into meaningful digital experiences.",
  subheadline:
    "I'm Krish Patel — a multidisciplinary UI/UX designer, graphic designer, video editor, and vibe coder using AI-assisted development to turn creative concepts into live, functional websites.",
  vibeStatement:
    "I use AI-assisted development and vibe coding to turn creative concepts and designs into functional websites.",
  location: CONTACT_CONFIG.location,
  availability: CONTACT_CONFIG.availabilityBadge,
};

export const CONTACT_INFO = {
  email: CONTACT_CONFIG.email,
  phone: CONTACT_CONFIG.whatsappDisplay,
  whatsappDisplay: CONTACT_CONFIG.whatsappDisplay,
  whatsappUrl: CONTACT_CONFIG.whatsappUrl,
  mailtoHref: CONTACT_CONFIG.mailtoHref,
  telHref: CONTACT_CONFIG.telHref,
  instagramHandle: CONTACT_CONFIG.instagramHandle,
  instagramUrl: CONTACT_CONFIG.instagramUrl,
  linkedinUrl: CONTACT_CONFIG.linkedinUrl,
  linkedinHandle: CONTACT_CONFIG.linkedinHandle,
  address: CONTACT_CONFIG.location,
};

export const EDUCATION = {
  degree: "Bachelor of Computer Science & Design",
  university: "Charutar Vidya Mandal University (CVM University)",
  collegeNote: "G H Patel College of Engineering & Technology (GCET), A Constituent College of CVM University",
  period: "June 2023 – June 2027",
  highlights: [
    "Uniting computer science engineering foundations with human-centered UI/UX design, visual communication, and interactive web systems.",
    "Designed official event communications for GCET & CVM University, including Ram Navami and the 25 Years of Kargil War commemoration.",
  ],
};

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: "freelance",
    role: "Freelance Multidisciplinary Designer & Video Editor",
    organization: "Independent Offline Freelancing",
    location: "Gujarat, India",
    period: "4 Years",
    durationBadge: "4 Years · Freelance",
    type: "Freelance",
    summary:
      "Working independently with clients on creative and digital projects, combining visual design, user experience, video production and social media management.",
    responsibilities: [
      { text: "Created graphic designs and promotional creatives." },
      { text: "Designed visual identities and branding materials." },
      { text: "Developed UI/UX concepts and digital interfaces." },
      { text: "Created website layouts, wireframes and prototypes." },
      { text: "Edited promotional videos, social media reels and commercial content." },
      { text: "Managed social media content and creative publishing workflows." },
      { text: "Created marketing materials and visual communication assets." },
      { text: "Worked directly with clients to understand requirements and deliver creative solutions." },
    ],
    tools: ["Adobe Photoshop", "Figma", "Adobe Premiere Pro", "Canva", "Social Media Management", "Vibe Coding"],
    evidenceSlug: "novexa-agency",
  },
  {
    id: "mysterydigiwebs",
    role: "UI/UX Design Intern",
    organization: "MysteryDigiWebs",
    location: "Rawal Nagar, Bhayander East, Mumbai (Technology, Digital Marketing & Web Development)",
    period: "15 June 2026 – 15 July 2026",
    durationBadge: "1 Month · Internship",
    type: "Internship",
    summary:
      "Completed a 1-month UI/UX Design Internship at MysteryDigiWebs, working on digital interfaces, wireframing, visual systems, and developer collaboration.",
    responsibilities: [
      { text: "Designed user interfaces for websites and digital platforms." },
      { text: "Created wireframes and basic prototypes for client requirements." },
      { text: "Assisted in improving user experience and visual design elements." },
      { text: "Worked on layout structuring, color schemes and typography." },
      { text: "Collaborated with developers for design implementation." },
    ],
    tools: ["Figma", "UI/UX Design", "Wireframing", "Prototyping", "Typography & Color Systems", "Developer Handoff"],
    evidenceSlug: "bait-al-anaqah",
    certificate: {
      title: "Internship Completion Certificate — UI/UX Design (Uploaded copy: 15 May 2026 – 15 June 2026)",
      issuer: "MysteryDigiWebs",
      issueDate: "Date update confirmation pending",
      address: "Office No. 09, Prince Plaza, Cabin Fatak Road, Rawal Nagar, Bhayander East, Mumbai",
      verifiedByCertificate: false,
      pdfAvailable: false,
    },
  },
];

export const EXPERTISE_TRACKS: ExpertiseTrack[] = [
  {
    id: "ui-ux",
    number: "01",
    title: "UI/UX Design",
    subtitle: "Web Platforms, Wireframes, Auth Flows & Mobile Apps",
    description:
      "Structuring digital journeys from client wireframes and basic prototypes to polished high-contrast interfaces—backed by hands-on UI/UX internship experience at MysteryDigiWebs.",
    deliverables: [
      "Website & Platform UI Design",
      "Wireframes & Client Prototypes",
      "iOS Mobile Commerce Flows",
      "Authentication & Navigation Drawers",
      "Layout, Color & Typography Systems",
    ],
    tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Developer Handoff"],
    featuredSlugs: ["bait-al-anaqah", "nike-sneaker-commerce"],
    previewImage: "/assets/projects/nike-commerce/mobile-showcase.webp",
    previewAlt: "Nike Sneaker iOS Mobile App UI Showcase",
  },
  {
    id: "vibe-coding",
    number: "02",
    title: "Vibe Coding & Website Building",
    subtitle: "AI-Assisted Creative Development & Live Web Launches",
    description:
      "I use AI-assisted development and vibe coding to turn creative concepts, editorial typography, and UI prototypes directly into fast, responsive, live production websites.",
    deliverables: [
      "Live Production Websites",
      "AI-Assisted Rapid Prototyping",
      "Next.js & React App Architecture",
      "CSS-First Motion & View Transitions",
      "Vercel & Custom Domain Deployment",
    ],
    tools: ["AI-Assisted Vibe Coding", "Next.js", "React", "TypeScript", "Modern CSS"],
    featuredSlugs: ["novexa-agency", "sarita-pujari-portfolio", "web-commerce-explorations"],
    previewImage: "/assets/projects/live-sites/novexa-desktop-hero.webp",
    previewAlt: "NOVEXA Agency live deployed website hero",
  },
  {
    id: "graphic-design",
    number: "03",
    title: "Graphic Design",
    subtitle: "Commercial Product Posters, Ad Campaigns & Print",
    description:
      "Crafting multi-format visual campaigns that translate seamlessly across widescreen web banners, vertical mobile stories, studio product composites, and physical print collateral.",
    deliverables: [
      "Skincare & FMCG Ad Campaigns",
      "Studio Product Photo Manipulation",
      "Tri-Fold Menus & Print Brochures",
      "College & Cultural Event Posters",
      "High-CTR YouTube & Reel Thumbnails",
    ],
    tools: ["Adobe Photoshop (CC 2019 – 2027)", "Figma", "Print Pre-Press Layout"],
    featuredSlugs: ["avance-commercial-campaigns", "loppy-gcet-client-print"],
    previewImage: "/assets/projects/commercial-campaigns/casio-watch-composite.webp",
    previewAlt: "Casio Highway Watch Commercial Product Manipulation Poster",
  },
  {
    id: "branding",
    number: "04",
    title: "Branding",
    subtitle: "Logos, Identity Systems & Tactile Stationery",
    description:
      "Building coherent visual identities rooted in practical touchpoints—from vector emblems and personal stationery to structured academic revision bookmarks and café packaging.",
    deliverables: [
      "Logo Marks & Wordmarks",
      "Business Card Systems",
      "Educational Stationery Systems",
      "Café Menu & Packaging Collateral",
      "Hang Tags & Thank You Inserts",
    ],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Brand Collateral Design"],
    featuredSlugs: ["crafttick-academic-system", "chai-post-craftoon-print"],
    previewImage: "/assets/projects/crafttick/stationery-card.webp",
    previewAlt: "Crafttick Brand Identity & Stationery System",
  },
  {
    id: "video-editing",
    number: "05",
    title: "Video Editing",
    subtitle: "Commercial Reels, Real Estate Drone & 4K Storytelling",
    description:
      "Editing story-driven vertical reels, aerial real-estate walkthroughs, jewelry brand films, QSR offer promos, and civil-engineering explainers with bilingual kinetic captions.",
    deliverables: [
      "4K Commercial & Jewellery Reels",
      "Real Estate Drone & Site Edits",
      "QSR & Boutique Offer Videos",
      "Kinetic Gujarati & English Captions",
      "4K Travel & Process Timelapses",
    ],
    tools: ["4K / Vertical Reel Editing", "Kinetic Captions", "Color Grading", "Photoshop Thumbnails"],
    featuredSlugs: ["vraj-vihar-real-engineering", "sundari-jewelry-commercials"],
    previewImage: "/assets/projects/video-campaigns/real-eng-kitchen.webp",
    previewAlt: "Real Engineering Video Campaign Poster",
  },
  {
    id: "social-media-management",
    number: "06",
    title: "Social Media Management",
    subtitle: "Content Planning, Instagram Workflows & Campaign Consistency",
    description:
      "Managing creative social feeds across strategy, content calendar creation, scheduling, visual consistency, audience engagement, and ongoing content monitoring across graphic posts and vertical reels.",
    deliverables: [
      "Social Media Account Management & Strategy",
      "Content Planning & Calendar Creation",
      "Instagram Feed & Reel Scheduling Workflows",
      "Promotional Campaign Coordination",
      "Social Branding & Basic Performance Monitoring",
    ],
    tools: ["Meta Business Suite / Instagram", "Adobe Photoshop", "Canva", "Adobe Premiere Pro"],
    featuredSlugs: ["avance-commercial-campaigns", "vraj-vihar-real-engineering"],
    previewImage: "/assets/projects/commercial-campaigns/avance-story-01.webp",
    previewAlt: "Avance Instagram Vertical Story Social Media Creative",
  },
];
