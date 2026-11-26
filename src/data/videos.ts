export interface VideoPortfolioItem {
  id: string;
  index: string;
  title: string;
  category:
    | "Commercial Ad"
    | "Real Estate & Drone"
    | "Fashion & Jewellery"
    | "Hospitality Promo"
    | "Technical Explainer"
    | "Travel Film"
    | "Motion & Process";
  client: string;
  year: string;
  duration: string;
  masterResolution: string;
  software: string;
  description: string;
  poster: string;
  videoSrc: string;
  aspect: "portrait" | "landscape";
  relatedSlug?: string;
}

export const VIDEO_PORTFOLIO: VideoPortfolioItem[] = [
  {
    id: "goverdhan-complex",
    index: "V-01",
    title: "Goverdhan Complex — Santrampur Aerial Growth Reel",
    category: "Real Estate & Drone",
    client: "Goverdhan Complex",
    year: "2026",
    duration: "0:51 (0:24 Preview)",
    masterResolution: "1080 × 1920 Vertical",
    software: "Video Editing & Gujarati Kinetic Captions",
    description:
      "Commercial real-estate showcase pairing elevated drone flyovers of Santrampur's growth corridor with crisp Gujarati kinetic subtitle hooks.",
    poster: "/assets/videos/goverdhan-complex-reel-poster.webp",
    videoSrc: "/assets/videos/goverdhan-complex-reel.mp4",
    aspect: "portrait",
    relatedSlug: "vraj-vihar-real-engineering",
  },
  {
    id: "sundari-bridal",
    index: "V-02",
    title: "Sundari — 4K Cinematic Jewellery Commercial",
    category: "Fashion & Jewellery",
    client: "Sundari Bridal Jewellery",
    year: "2026",
    duration: "0:28 (0:24 Preview)",
    masterResolution: "4K UHD (2160 × 3840)",
    software: "4K Color Grading & Commercial Editing",
    description:
      "Moody luxury showroom commercial highlighting emerald and diamond bridal sets through slow atmospheric camera reveals and warm highlight grading.",
    poster: "/assets/videos/jewelry-cinematic-reel-poster.webp",
    videoSrc: "/assets/videos/jewelry-cinematic-reel.mp4",
    aspect: "portrait",
    relatedSlug: "sundari-jewelry-commercials",
  },
  {
    id: "real-eng-parking",
    index: "V-03",
    title: "Real Engineering — Structural Parking Explainer",
    category: "Technical Explainer",
    client: "Real Engineering",
    year: "2026",
    duration: "2:02 (0:24 Preview)",
    masterResolution: "1080 × 1920 Vertical",
    software: "Short-Form Pacing & Custom Thumbnail",
    description:
      "Educational civil-engineering vertical reel featuring on-site problem breakdowns, animated callout titles, and punchy retention pacing.",
    poster: "/assets/videos/real-engineering-reel-poster.webp",
    videoSrc: "/assets/videos/real-engineering-reel.mp4",
    aspect: "portrait",
    relatedSlug: "vraj-vihar-real-engineering",
  },
  {
    id: "cinematic-logo-unboxing",
    index: "V-04",
    title: "Showroom Unboxing & Brand Logo Reveal Film",
    category: "Commercial Ad",
    client: "Jewellery Showroom Campaign",
    year: "2026",
    duration: "1:05 (0:20 Preview)",
    masterResolution: "4K UHD (2160 × 3840)",
    software: "4K Commercial Editing & Brand Integration",
    description:
      "Warm daylight brand commercial tracing velvet jewelry-box presentation, tactile packaging details, and clean end-card logo animation.",
    poster: "/assets/videos/cinematic-logo-unboxing-poster.webp",
    videoSrc: "/assets/videos/cinematic-logo-unboxing.mp4",
    aspect: "portrait",
    relatedSlug: "sundari-jewelry-commercials",
  },
  {
    id: "bnb-navaratri",
    index: "V-05",
    title: "B&B Café — Navaratri Special Offer Reel",
    category: "Hospitality Promo",
    client: "B&B (Good Food Better Mood)",
    year: "2026",
    duration: "0:38 (0:24 Preview)",
    masterResolution: "4K UHD (2160 × 3840)",
    software: "Motion Menu Overlays & Reel Editing",
    description:
      "Energetic QSR festive promotion integrating layered menu graphics, ₹279–₹700 combo cutouts, and rhythmic presenter cuts.",
    poster: "/assets/videos/bnb-promo-reel-poster.webp",
    videoSrc: "/assets/videos/bnb-promo-reel.mp4",
    aspect: "portrait",
    relatedSlug: "vraj-vihar-real-engineering",
  },
  {
    id: "jija-fashion-couture",
    index: "V-06",
    title: "Jija Fashion — Bridal & Ethnic Couture Reel",
    category: "Fashion & Jewellery",
    client: "Jija Fashion",
    year: "2026",
    duration: "0:56 (0:20 Preview)",
    masterResolution: "4K UHD (2160 × 3840)",
    software: "4K Lookbook Editing & Color Polish",
    description:
      "Showroom fashion lookbook edit showcasing designer lehengas and ethnic ensembles with beat-matched transitions and natural skin-tone preservation.",
    poster: "/assets/videos/jija-fashion-couture-poster.webp",
    videoSrc: "/assets/videos/jija-fashion-couture.mp4",
    aspect: "portrait",
    relatedSlug: "sundari-jewelry-commercials",
  },
  {
    id: "jewelry-75off",
    index: "V-07",
    title: "75% Off Retail Promo — Presenter & UI Stock Cut",
    category: "Commercial Ad",
    client: "Jewellery Retail Campaign",
    year: "2026",
    duration: "0:44 (0:20 Preview)",
    masterResolution: "4K UHD (2160 × 3840)",
    software: "Motion Callouts & B-Roll Compositing",
    description:
      "Fast-paced promotional reel blending in-store presenter framing with floating animated icon bubbles and stock B-roll inserts.",
    poster: "/assets/videos/jewelry-75off-motion-poster.webp",
    videoSrc: "/assets/videos/jewelry-75off-motion.mp4",
    aspect: "portrait",
    relatedSlug: "sundari-jewelry-commercials",
  },
  {
    id: "bnb-combo-offer",
    index: "V-08",
    title: "B&B Café — ₹350 Combo Offer Motion Reel",
    category: "Hospitality Promo",
    client: "B&B (Good Food Better Mood)",
    year: "2026",
    duration: "0:52 (0:20 Preview)",
    masterResolution: "4K UHD (2160 × 3840)",
    software: "Promo Graphics & Short-Form Editing",
    description:
      "Two-host café reel anchored by custom full-screen ₹350 combo offer cards (veggie burgers, cold drinks, and hot fudge brownie).",
    poster: "/assets/videos/bnb-combo-offer-reel-poster.webp",
    videoSrc: "/assets/videos/bnb-combo-offer-reel.mp4",
    aspect: "portrait",
    relatedSlug: "vraj-vihar-real-engineering",
  },
  {
    id: "vraj-vihar-ai-commercial",
    index: "V-09",
    title: "Vraj Vihar — AI Lifestyle & Avenue Brand Film",
    category: "Real Estate & Drone",
    client: "Vraj Vihar Township",
    year: "2026",
    duration: "0:53 (0:20 Preview)",
    masterResolution: "1080 × 1920 Vertical",
    software: "AI Visual Synthesis + Brand Logo Cut",
    description:
      "Hybrid lifestyle commercial merging generative visual scenes with actual landscaped township avenue footage and closing identity lockup.",
    poster: "/assets/videos/vraj-vihar-ai-commercial-poster.webp",
    videoSrc: "/assets/videos/vraj-vihar-ai-commercial.mp4",
    aspect: "portrait",
    relatedSlug: "vraj-vihar-real-engineering",
  },
  {
    id: "vraj-vihar-limited-bungalows",
    index: "V-10",
    title: "Vraj Vihar — Limited Bungalows Presenter Reel",
    category: "Real Estate & Drone",
    client: "Vraj Vihar Township",
    year: "2026",
    duration: "1:11 (0:20 Preview)",
    masterResolution: "1080 × 1920 Vertical",
    software: "Kinetic Typography & Outdoor Audio Mix",
    description:
      "On-location township walk-and-talk announcement edited for clarity across outdoor lighting shifts with bold kinetic text emphasis.",
    poster: "/assets/videos/vraj-vihar-limited-bungalows-poster.webp",
    videoSrc: "/assets/videos/vraj-vihar-limited-bungalows.mp4",
    aspect: "portrait",
    relatedSlug: "vraj-vihar-real-engineering",
  },
  {
    id: "vraj-vihar-house-02",
    index: "V-11",
    title: "Vraj Vihar House No. 02 — Bhoomi Pujan Story",
    category: "Real Estate & Drone",
    client: "Vraj Vihar Township",
    year: "2026",
    duration: "0:31 (0:20 Preview)",
    masterResolution: "4K UHD (2160 × 3840)",
    software: "4K Documentary Story Cut",
    description:
      "Emotional homeowner milestone reel capturing agreement signing and traditional foundation rituals for House No. 02.",
    poster: "/assets/videos/vraj-vihar-house-02-story-poster.webp",
    videoSrc: "/assets/videos/vraj-vihar-house-02-story.mp4",
    aspect: "portrait",
    relatedSlug: "vraj-vihar-real-engineering",
  },
  {
    id: "kedarnath-4k",
    index: "V-12",
    title: "Kedarnath Expedition — 4K Widescreen Travel Film",
    category: "Travel Film",
    client: "Personal Travel Documentary",
    year: "2026",
    duration: "0:37 (0:24 Preview)",
    masterResolution: "4K UHD (3840 × 2160 Landscape)",
    software: "4K Landscape Montage & Typography Hook",
    description:
      "Widescreen 4K Himalayan waterfall and mountain trek montage opening with a crisp editorial kinetic text hook.",
    poster: "/assets/videos/kedarnath-4k-edit-poster.webp",
    videoSrc: "/assets/videos/kedarnath-4k-edit.mp4",
    aspect: "landscape",
    relatedSlug: "vraj-vihar-real-engineering",
  },
  {
    id: "krish-motion-intro",
    index: "V-13",
    title: "KRISH PATEL — 3D Light-Sweep Motion Intro",
    category: "Motion & Process",
    client: "Personal Studio Identity",
    year: "2022",
    duration: "0:14",
    masterResolution: "1920 × 1080 Landscape",
    software: "Motion Title Animation & Audio Sync",
    description:
      "Glowing electric-blue kinetic wordmark reveal built as a studio bumper intro for personal channel and showcase reels.",
    poster: "/assets/videos/krish-motion-intro-poster.webp",
    videoSrc: "/assets/videos/krish-motion-intro.mp4",
    aspect: "landscape",
    relatedSlug: "kinetic-type-motion-lab",
  },
  {
    id: "design-cut-timelapse",
    index: "V-14",
    title: "'DESIGN' Diagonal Slice — Photoshop Process Reel",
    category: "Motion & Process",
    client: "Typography Craft Documentation",
    year: "2023",
    duration: "0:17",
    masterResolution: "1080 × 1920 Vertical",
    software: "Adobe Photoshop + Screen-Capture Edit",
    description:
      "Recorded canvas workflow revealing gradient clipping masks and diagonal slice shadow alignment inside Photoshop.",
    poster: "/assets/videos/design-type-timelapse-poster.webp",
    videoSrc: "/assets/videos/design-type-timelapse.mp4",
    aspect: "portrait",
    relatedSlug: "kinetic-type-motion-lab",
  },
  {
    id: "shadow-perspective-timelapse",
    index: "V-15",
    title: "'SHADOW' Perspective Cast — Photoshop Process Reel",
    category: "Motion & Process",
    client: "Typography Craft Documentation",
    year: "2023",
    duration: "0:08",
    masterResolution: "1080 × 1920 Vertical",
    software: "Adobe Photoshop + Process Edit",
    description:
      "Compact speed-art reel demonstrating perspective vanishing-point floor shadow projection on bold geometric letterforms.",
    poster: "/assets/videos/shadow-type-timelapse-poster.webp",
    videoSrc: "/assets/videos/shadow-type-timelapse.mp4",
    aspect: "portrait",
    relatedSlug: "kinetic-type-motion-lab",
  },
];
