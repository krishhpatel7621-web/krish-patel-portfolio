export type ProjectCategory =
  | "UI/UX Design"
  | "Web Design"
  | "Creative Development"
  | "Branding"
  | "Graphic Design"
  | "Video Editing"
  | "Creative Experiments";

export interface ProjectMedia {
  src: string;
  alt: string;
  caption: string;
  aspect?: "landscape" | "portrait" | "square" | "wide";
}

export interface ProjectVideo {
  src: string;
  poster: string;
  title: string;
  duration: string;
  format: string;
  aspect: "portrait" | "landscape";
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  primaryCategory: ProjectCategory;
  categories: ProjectCategory[];
  year: string;
  client: string;
  role: string;
  tools: string[];
  featured: boolean;
  liveUrl?: string;
  heroImage: string;
  hoverImage: string;
  heroAlt: string;
  accentColor: string;
  summary: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  researchAndContext: string;
  userFlowsOrSystem: { step: string; label: string; detail: string }[];
  designExploration: string;
  responsiveNotes: string;
  challenges: string;
  outcomes: { label: string; value: string }[];
  learnings: string[];
  gallery: ProjectMedia[];
  videos?: ProjectVideo[];
}

export const PROJECT_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Web Design",
  "Creative Development",
  "UI/UX Design",
  "Video Editing",
  "Branding",
  "Graphic Design",
  "Creative Experiments",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "novexa-agency",
    index: "01",
    title: "NOVEXA Agency",
    subtitle: "Live Creative & Digital Agency Website Built with Vibe Coding",
    primaryCategory: "Web Design",
    categories: ["Web Design", "Creative Development", "UI/UX Design"],
    year: "2026",
    client: "NOVEXA Agency (Live Production Website)",
    role: "UI/UX Designer, Website Builder & Vibe Coder",
    tools: ["Vibe Coding (AI-Assisted Dev)", "Modern Web Architecture", "Editorial UI Systems"],
    featured: true,
    liveUrl: "https://novexaagency.com/",
    heroImage: "/assets/projects/live-sites/novexa-desktop-hero.webp",
    hoverImage: "/assets/projects/live-sites/novexa-desktop-mid.webp",
    heroAlt: "NOVEXA Agency live website hero on desktop",
    accentColor: "#315BFA",
    summary:
      "Live production agency website created through UI/UX direction and AI-assisted vibe coding—uniting editorial serif-and-monospace typography, selected portfolio showcases, and responsive inquiry flows.",
    overview:
      "NOVEXA Agency ('We Create Digital Experiences That People Remember') is a live creative and digital agency site showcasing graphic design, branding, social media, and web engineering services. Built using vibe coding and modern frontend workflows, the site demonstrates how design intuition translates directly into shipped production code.",
    problemStatement:
      "Creative agencies need their own website to act as living proof of visual taste, editorial pacing, and technical execution without bloated templates.",
    objectives: [
      "Pair high-contrast editorial headline typography with crisp monospace positioning metadata.",
      "Integrate a curated Selected Work showcase featuring projects like the Anaqah Luxury Platform and regional reel campaigns.",
      "Ship a fast, responsive multi-section web experience live on custom domain novexaagency.com.",
    ],
    researchAndContext:
      "Structured around immediate agency positioning above the fold ('Design × Technology × Strategy'), clear service tracks (Logo, UI/UX, Web, Digital), and direct 'Let's Talk' conversion triggers.",
    userFlowsOrSystem: [
      { step: "01", label: "Editorial Hero & Directory Preview", detail: "Asymmetric headline + featured Anaqah Luxury Platform preview card above the fold." },
      { step: "02", label: "Positioning & Marquee Band", detail: "Dark high-contrast capability strip separating hero and curated portfolio showcase." },
      { step: "03", label: "Selected Work & Process", detail: "Structured case previews moving from 'Design With Purpose' through 'From Idea To Impact'." },
      { step: "04", label: "Mobile Responsive Flow", detail: "Clean single-column 390px adaptation preserving CTA prominence and readability." },
    ],
    designExploration:
      "Balanced warm off-white editorial surfaces against bold black-and-gold typographic contrast, minimal pill navigation, and structured process storytelling.",
    responsiveNotes:
      "Verified live across 1440px desktop and 390px mobile viewports with clean vertical hierarchy and responsive grid collapse.",
    challenges:
      "Translating editorial magazine proportions cleanly from concept into live production CSS and responsive breakpoints via iterative AI-assisted vibe coding.",
    outcomes: [
      { label: "Live Production URL", value: "novexaagency.com (Active Production Site)" },
      { label: "Build Approach", value: "UI/UX Direction & AI-Assisted Vibe Coding" },
      { label: "Scope Delivered", value: "Agency Landing Architecture, Selected Work & Contact Flow" },
    ],
    learnings: [
      "Vibe coding bridges the gap between static Figma/Photoshop layouts and live interactive typography on real browsers.",
      "Anchoring the hero with a live featured project tile increases immediate credibility.",
    ],
    gallery: [
      { src: "/assets/projects/live-sites/novexa-desktop-hero.webp", alt: "NOVEXA Agency desktop hero screenshot", caption: "Live Desktop Hero — novexaagency.com (1440×900)", aspect: "landscape" },
      { src: "/assets/projects/live-sites/novexa-desktop-mid.webp", alt: "NOVEXA Agency selected work section", caption: "Marquee & Selected Work Showcase Section", aspect: "landscape" },
      { src: "/assets/projects/live-sites/novexa-mobile.webp", alt: "NOVEXA Agency mobile viewport screenshot", caption: "Mobile Responsive Adaptation (390×844)", aspect: "portrait" },
    ],
  },
  {
    slug: "sarita-pujari-portfolio",
    index: "02",
    title: "Sarita Pujari — Fashion Portfolio",
    subtitle: "Live Bespoke Fashion & Garment Studio Website",
    primaryCategory: "Creative Development",
    categories: ["Creative Development", "Web Design", "UI/UX Design"],
    year: "2026",
    client: "Sarita Pujari (Fashion Designer & Garment Maker)",
    role: "Website Builder, UI/UX Designer & Vibe Coder",
    tools: ["Vibe Coding (AI-Assisted Dev)", "Vercel Deployment", "Editorial Layout"],
    featured: true,
    liveUrl: "https://sarita-pujari-portfolio.vercel.app/",
    heroImage: "/assets/projects/live-sites/sarita-desktop-hero.webp",
    hoverImage: "/assets/projects/live-sites/sarita-desktop-mid.webp",
    heroAlt: "Sarita Pujari Fashion Portfolio live hero on Vercel",
    accentColor: "#171717",
    summary:
      "A bespoke live fashion designer and garment-maker portfolio engineered with rich oxblood-and-parchment editorial framing, interactive Story Highlights albums, and tactile archive storytelling.",
    overview:
      "Built for fashion designer and pattern-maker Sarita Pujari, this live web application presents 36 catalogued pieces, independent studio diaries, fabric swatches, and zero-waste garment construction through a warm, expressive visual language.",
    problemStatement:
      "Independent garment makers rarely fit inside minimalist tech templates—their work demands tactile atmosphere, studio diaries, and rich visual storytelling around raw fabric and pattern drafting.",
    objectives: [
      "Create an editorial cover aesthetic pairing deep burgundy framing with parchment studio cards.",
      "Design interactive 'Story Highlights' albums (Studio, Swatches, Fittings, Rework, Zero-Waste, Details).",
      "Deploy a fast, responsive live site on Vercel showcasing 36 catalogued studio pieces.",
    ],
    researchAndContext:
      "Fashion editorial portfolios succeed when behind-the-scenes process (cutting tables, fittings, material swatches) feels as curated as finished lookbook portraits.",
    userFlowsOrSystem: [
      { step: "01", label: "Editorial Cover Hero", detail: "Deep burgundy container framing bold 'PORTFOLIO / SARITA PUJARI' type, floating studio portrait, and Bespoke availability pill." },
      { step: "02", label: "Story Highlights Albums", detail: "Six circular studio diary albums (8 to 18 posts each) inviting tactile behind-the-scenes exploration." },
      { step: "03", label: "Maker Philosophy & Archive", detail: "Bento stat badge (36 Pieces, 08 Phases, 01 Studio) paired with 'About Me' and archive navigation." },
    ],
    designExploration:
      "Combined heavy geometric display typography with handwritten script accents ('Hey, it's Sarita ✨') and parchment pill navigation to reflect bespoke handcraft.",
    responsiveNotes:
      "Deployed on Vercel and verified across 1440px desktop and 390px mobile viewports.",
    challenges:
      "Balancing dense visual storytelling (story reels, swatches, process diaries) while keeping above-the-fold navigation uncluttered and effortless.",
    outcomes: [
      { label: "Live Deployment", value: "sarita-pujari-portfolio.vercel.app" },
      { label: "Catalog Structure", value: "36 Pieces · 6 Curated Studio Albums" },
    ],
    learnings: [
      "Domain-matched palettes (deep burgundy & warm cream for fashion craft) outperform generic monochrome defaults.",
      "Circular story-highlight modules make behind-the-scenes process photography immediately engaging.",
    ],
    gallery: [
      { src: "/assets/projects/live-sites/sarita-desktop-hero.webp", alt: "Sarita Pujari live portfolio desktop hero", caption: "Live Hero — sarita-pujari-portfolio.vercel.app", aspect: "landscape" },
      { src: "/assets/projects/live-sites/sarita-desktop-mid.webp", alt: "Sarita Pujari Story Highlights and About Me", caption: "Story Highlights Studio Diaries & Philosophy Spread", aspect: "landscape" },
      { src: "/assets/projects/live-sites/sarita-mobile.webp", alt: "Sarita Pujari mobile responsive view", caption: "Mobile Responsive View (390×844)", aspect: "portrait" },
    ],
  },
  {
    slug: "bait-al-anaqah",
    index: "03",
    title: "Bait Al Anaqah",
    subtitle: "House of Elegance — Bespoke Tailoring Web & Auth System",
    primaryCategory: "UI/UX Design",
    categories: ["UI/UX Design", "Web Design"],
    year: "2024",
    client: "Bait Al Anaqah (Dubai, UAE)",
    role: "UI/UX & Web Designer",
    tools: ["Adobe Photoshop CC 2019", "UI Component Layout", "Responsive Prototyping"],
    featured: true,
    heroImage: "/assets/projects/bait-al-anaqah/hero-dark.webp",
    hoverImage: "/assets/projects/bait-al-anaqah/auth-login-dark.webp",
    heroAlt: "Bait Al Anaqah Dark Bespoke Tailoring Hero Interface",
    accentColor: "#171717",
    summary:
      "17-screen interface system for a Dubai bespoke tailoring atelier—spanning dark luxury suiting aesthetics, service architecture, glassmorphic Email/Phone auth, and mobile drawers.",
    overview:
      "Bait Al Anaqah ('The House of Elegance') offers bespoke dressmaking, garment alterations, and corporate uniform tailoring in Dubai, UAE. The archive contains 17 distinct UI screens and iterative explorations spanning dark editorial luxury, warm daylight tailoring photography, and approachable lilac/illustrated variants.",
    problemStatement:
      "A bespoke tailoring house serving private clients and corporate uniform buyers needed a digital presence that conveys hand-stitched luxury while keeping key user tasks—exploring services, logging into client accounts, and contacting the Dubai showroom—frictionless.",
    objectives: [
      "Establish strong visual authority immediately above the fold for bespoke menswear and tailoring.",
      "Clarify three core service pillars: Alterations, Custom Dressmaking, and Corporate Uniforms.",
      "Design dual authentication pathways (Email and Phone Number) for client appointment & order tracking.",
      "Explore contrasting visual directions (dark obsidian vs. daylight editorial vs. soft lilac) before locking final hierarchy.",
    ],
    researchAndContext:
      "Tailoring clients weigh craftsmanship cues (stitching detail, fabric drape, suit structure) alongside practical information such as Dubai showroom location, phone (+971 565777763), and Mon–Fri showroom hours (10:00 AM – 4:00 PM).",
    userFlowsOrSystem: [
      { step: "01", label: "Entry & Brand Hook", detail: "Full-bleed tailoring hero introducing Bait Al Anaqah with primary navigation (Home, Shop, Services, Contact, Our Team)." },
      { step: "02", label: "Service Discovery", detail: "Structured Alterations, Custom, and Uniforms cards with photography and craft descriptions." },
      { step: "03", label: "Client Auth Modal", detail: "Glassmorphic Login & Register panels supporting tab switch between Email and Phone Number + Forgot Password recovery." },
      { step: "04", label: "Drawer & Showroom Contact", detail: "Slide-out mobile menu drawer and split-card Dubai map contact screen with reach-us hours." },
    ],
    designExploration:
      "The archived screens capture an authentic multi-stage exploration: an early light editorial hero with carousel dots, a soft-lilac card iteration with dashed stitching lines and custom sewing illustrations, and a refined dark obsidian menswear direction using translucent glass overlays and crisp serif headings.",
    responsiveNotes:
      "Designed across 1920×1080 desktop viewports, extended scrollable service pages (1920×2391 / 1920×2484), and slide-over mobile drawer states keeping cart and account controls anchored at the bottom.",
    challenges:
      "Balancing high-contrast readability over detailed suiting textures during translucent modal states, resolved by pairing frosted dark surfaces with subtle hairline borders and clear input separation.",
    outcomes: [
      { label: "Archived Screens", value: "17 UI screens & iterations delivered" },
      { label: "Core Flows", value: "Hero, Services, Login/Register, Drawer, Contact" },
      { label: "Live Showcase", value: "Also featured inside NOVEXA Agency directory" },
    ],
    learnings: [
      "Comparing daylight editorial and dark luxury explorations side-by-side revealed how photography mood dramatically elevates perceived tailoring craft.",
      "Separating Email vs. Phone Number tabs inside a single compact card prevents registration form fatigue.",
    ],
    gallery: [
      { src: "/assets/projects/bait-al-anaqah/hero-dark.webp", alt: "Dark bespoke suiting hero", caption: "Dark Luxury Direction — Bespoke Suiting Hero", aspect: "landscape" },
      { src: "/assets/projects/bait-al-anaqah/auth-login-dark.webp", alt: "Glassmorphic login modal", caption: "Dual-Channel Login Overlay (Email & Phone)", aspect: "landscape" },
      { src: "/assets/projects/bait-al-anaqah/auth-register-dark.webp", alt: "Glassmorphic register modal", caption: "Account Registration Glassmorphic State", aspect: "landscape" },
      { src: "/assets/projects/bait-al-anaqah/hero-light.webp", alt: "Daylight tailoring hero", caption: "Exploration A — Daylight Atelier Hero & Carousel", aspect: "landscape" },
      { src: "/assets/projects/bait-al-anaqah/services-editorial.webp", alt: "Clean editorial services layout", caption: "Services Architecture — Clean Editorial Grid", aspect: "portrait" },
      { src: "/assets/projects/bait-al-anaqah/services-lilac.webp", alt: "Lilac stitch-line services concept", caption: "Exploration B — Soft Lilac Stitching Concept", aspect: "portrait" },
      { src: "/assets/projects/bait-al-anaqah/contact-page.webp", alt: "Dubai showroom contact page", caption: "Dubai UAE Map & Contact Card Layout", aspect: "portrait" },
      { src: "/assets/projects/bait-al-anaqah/story-illustrated.webp", alt: "Illustrated brand story layout", caption: "Illustrated Atelier Story Exploration", aspect: "portrait" },
      { src: "/assets/projects/bait-al-anaqah/drawer-auth-light.webp", alt: "Slide-out drawer paired with login modal", caption: "Navigation Drawer + Light Auth Surface", aspect: "portrait" },
    ],
  },
  {
    slug: "nike-sneaker-commerce",
    index: "04",
    title: "Nike Air Commerce UI",
    subtitle: "iOS Sneaker Shopping App & Desktop Product Hero",
    primaryCategory: "UI/UX Design",
    categories: ["UI/UX Design", "Web Design"],
    year: "2023 – 2024",
    client: "Concept Product Case Study",
    role: "Product & Visual UI Designer",
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Mobile UI Mockup"],
    featured: true,
    heroImage: "/assets/projects/nike-commerce/web-presto-hero.webp",
    hoverImage: "/assets/projects/nike-commerce/ios-catalog.webp",
    heroAlt: "Nike Air Presto iD Desktop Web Configurator Concept",
    accentColor: "#315BFA",
    summary:
      "A two-platform footwear commerce experience uniting an energetic iOS mobile shopping app ('Throwback Future' & Air Max catalog) with a bold desktop sneaker configurator concept.",
    overview:
      "Designed across mobile and desktop contexts, this concept study focuses on making high-visual-impact sneakers the undisputed focal point of the interface while preserving scannable filtering, color-swatch previews, and single-thumb checkout affordances.",
    problemStatement:
      "Footwear e-commerce interfaces often crowd product silhouettes behind dense grids and text badges, diluting the sculptural identity of flagship sneaker drops.",
    objectives: [
      "Create an energetic onboarding splash screen that bridges heritage Air Max attitude with clean white-space clarity.",
      "Design a mobile catalog card system allowing sneakers to break softly out of card boundaries for depth.",
      "Extend the visual language into a desktop flagship hero for Nike Air Presto iD with live size and color controls.",
    ],
    researchAndContext:
      "Analyzed sneaker drop patterns where collectors scan silhouette angle, colorway dots, and price immediately before opening full specs—prioritizing horizontal category tabs (Lifestyle, Running, Tennis) with item counts.",
    userFlowsOrSystem: [
      { step: "01", label: "iOS Onboarding Splash", detail: "'Nike Throwback Future' tilted diagonal color bands framing the sneaker silhouette with a single floating 'Go' CTA." },
      { step: "02", label: "Collection & Category Feed", detail: "Top featured Nike Air Max carousel + tabbed Lifestyle (35), Running (41), and Tennis (118) product grid." },
      { step: "03", label: "Desktop Drop Hero", detail: "Nike Air Presto iD widescreen view featuring colorway selector, size stepper (10.5), and vertical slide index (01–05)." },
    ],
    designExploration:
      "Combined vector geometric line art and depth-shadow cutouts in Illustrator and Photoshop so footwear silhouettes pop off light frosted card surfaces, paired with bold italicized display typography on desktop.",
    responsiveNotes:
      "Built for iOS mobile aspect frames (with bottom tab navigation anchored around Search) alongside 1920×1080 widescreen desktop product layouts.",
    challenges:
      "Maintaining card alignment when allowing sneaker heels and toes to overlap container edges—solved by disciplined internal padding and consistent diagonal product angles.",
    outcomes: [
      { label: "Platforms Covered", value: "iOS Mobile App & Desktop Web Configurator Hero" },
      { label: "Design Assets", value: "Photoshop & Illustrator Vector/Raster UI System" },
    ],
    learnings: [
      "Controlled container overflow creates natural 3D depth without heavy shadows.",
      "Repeating colorway dot tokens across mobile cards and desktop configurators creates immediate cross-device familiarity.",
    ],
    gallery: [
      { src: "/assets/projects/nike-commerce/mobile-showcase.webp", alt: "Dual iPhone mockup presentation", caption: "Two-Screen Perspective Showcase (Splash + Catalog)", aspect: "portrait" },
      { src: "/assets/projects/nike-commerce/ios-splash.webp", alt: "Nike Throwback Future iOS splash screen", caption: "iOS Entry Screen — Diagonal Kinetic Color Accent", aspect: "square" },
      { src: "/assets/projects/nike-commerce/ios-catalog.webp", alt: "Nike Air Max iOS catalog screen", caption: "Home Feed — Featured Carousel & Category Filter Grid", aspect: "square" },
      { src: "/assets/projects/nike-commerce/web-presto-hero.webp", alt: "Nike Air Presto iD web hero", caption: "Desktop Flagship Product Hero — Nike Air Presto iD", aspect: "landscape" },
    ],
  },
  {
    slug: "vraj-vihar-real-engineering",
    index: "05",
    title: "Vraj Vihar & Real Engineering Reels",
    subtitle: "Real Estate Drone Films, Technical Explainers & Hospitality Promos",
    primaryCategory: "Video Editing",
    categories: ["Video Editing", "Graphic Design"],
    year: "2026",
    client: "Vraj Vihar Township, Goverdhan Complex, Real Engineering, B&B Café",
    role: "Video Editor, Motion Captioner & Thumbnail Designer",
    tools: ["4K / Vertical Reel Editing", "Kinetic Gujarati & English Captions", "Adobe Photoshop 27.6"],
    featured: true,
    heroImage: "/assets/projects/video-campaigns/real-eng-kitchen.webp",
    hoverImage: "/assets/projects/video-campaigns/vrajvihar-festival.webp",
    heroAlt: "Real Engineering Vertical Video Campaign Poster",
    accentColor: "#B8EF72",
    summary:
      "High-retention vertical video campaigns across regional real estate (Vraj Vihar, Goverdhan Complex), civil engineering explainers (Real Engineering), QSR promos (B&B Café), and 4K travel editing.",
    overview:
      "Drawn from 25 raw video exports and 11 custom vertical thumbnails in the studio archive, this track showcases full-funnel short-form production: aerial drone transitions, bilingual Gujarati/English kinetic captions, presenter hooks, and high-visibility feed covers.",
    problemStatement:
      "Regional developments, civil educators, and cafés rely on Reels and Shorts where viewers decide in 1.5 seconds whether to watch or swipe past.",
    objectives: [
      "Pair crisp visual hooks (drone reveals, dramatic lighting, bold cover typography) with tight rhythm cuts.",
      "Unify Real Engineering's construction problem-solving series with high-contrast yellow-and-black thumbnail branding.",
      "Deliver culturally resonant lifestyle and homeowner stories for Vraj Vihar Township in Lunawada.",
    ],
    researchAndContext:
      "Vertical 9:16 mobile feeds compete in noisy environments—making bold presenter eye-line framing, bilingual kinetic text, and curiosity-gap thumbnails essential for retention.",
    userFlowsOrSystem: [
      { step: "01", label: "Drone & Real Estate Reels", detail: "Goverdhan Complex Santrampur aerial growth reel, Vraj Vihar Limited Bungalows, AI Lifestyle Commercial & House No. 02 story." },
      { step: "02", label: "Civil Explainers & Thumbnails", detail: "Real Engineering parking explainer paired with Six Module Kitchen, Water Tank, Solar Loss & Termite thumbnails." },
      { step: "03", label: "QSR Offer Reels", detail: "B&B Café Navaratri & ₹350 combo reels combining host walk-ins with animated menu plates." },
      { step: "04", label: "4K Travel Documentary", detail: "Kedarnath widescreen 4K expedition cut opening on a rhythmic editorial text hook." },
    ],
    designExploration:
      "Contrasted warm Gujarati festival calligraphy for residential storytelling against bold high-contrast technical explainer covers.",
    responsiveNotes:
      "Source masters produced in 4K UHD (2160×3840 vertical / 3840×2160 landscape) and web-encoded into lightweight H.264 previews loaded strictly on user play.",
    challenges:
      "Archiving gigabytes of raw 4K masters cleanly while keeping the web portfolio instant—solved with WebP posters and lazy on-demand playback.",
    outcomes: [
      { label: "Videos Produced", value: "8 Real Estate, QSR, Explainer & Travel Edits" },
      { label: "Thumbnail Suite", value: "Custom Vertical Reel Covers & Bilingual Kinetic Captions" },
    ],
    learnings: [
      "Consistent thumbnail framing across an educational series builds immediate feed recognition.",
      "Bilingual Gujarati/English kinetic captions dramatically boost silent-autoplay comprehension.",
    ],
    videos: [
      {
        src: "/assets/videos/goverdhan-complex-reel.mp4",
        poster: "/assets/videos/goverdhan-complex-reel-poster.webp",
        title: "Goverdhan Complex — Santrampur Growth Reel",
        duration: "0:24 Preview (0:51 Full)",
        format: "9:16 Vertical · Drone + Gujarati Kinetic Subtitles",
        aspect: "portrait",
      },
      {
        src: "/assets/videos/real-engineering-reel.mp4",
        poster: "/assets/videos/real-engineering-reel-poster.webp",
        title: "Real Engineering — Parking Structural Explainer",
        duration: "0:24 Preview (2:02 Full)",
        format: "9:16 Vertical · Educational Reel",
        aspect: "portrait",
      },
      {
        src: "/assets/videos/bnb-promo-reel.mp4",
        poster: "/assets/videos/bnb-promo-reel-poster.webp",
        title: "B&B Café — Navaratri Promo Reel",
        duration: "0:24 Preview (0:38 Full)",
        format: "9:16 Vertical · Animated Menu Cutouts",
        aspect: "portrait",
      },
      {
        src: "/assets/videos/bnb-combo-offer-reel.mp4",
        poster: "/assets/videos/bnb-combo-offer-reel-poster.webp",
        title: "B&B Café — ₹350 Combo Offer Reel",
        duration: "0:20 Preview (0:52 Full)",
        format: "9:16 Vertical · 4K Master",
        aspect: "portrait",
      },
      {
        src: "/assets/videos/vraj-vihar-ai-commercial.mp4",
        poster: "/assets/videos/vraj-vihar-ai-commercial-poster.webp",
        title: "Vraj Vihar — AI Lifestyle Commercial",
        duration: "0:20 Preview (0:53 Full)",
        format: "9:16 Vertical · AI Visuals + Township Cut",
        aspect: "portrait",
      },
      {
        src: "/assets/videos/vraj-vihar-limited-bungalows.mp4",
        poster: "/assets/videos/vraj-vihar-limited-bungalows-poster.webp",
        title: "Vraj Vihar — Limited Bungalows Launch",
        duration: "0:20 Preview (1:11 Full)",
        format: "9:16 Vertical · Presenter + Text",
        aspect: "portrait",
      },
      {
        src: "/assets/videos/vraj-vihar-house-02-story.mp4",
        poster: "/assets/videos/vraj-vihar-house-02-story-poster.webp",
        title: "Vraj Vihar House No. 02 — Bhoomi Pujan Story",
        duration: "0:20 Preview (0:31 Full)",
        format: "9:16 Vertical · 4K Documentary Cut",
        aspect: "portrait",
      },
      {
        src: "/assets/videos/kedarnath-4k-edit.mp4",
        poster: "/assets/videos/kedarnath-4k-edit-poster.webp",
        title: "Kedarnath Expedition — 4K Travel Montage",
        duration: "0:24 Preview (0:37 Full)",
        format: "16:9 Landscape · 4K UHD Cut",
        aspect: "landscape",
      },
    ],
    gallery: [
      { src: "/assets/projects/video-campaigns/real-eng-kitchen.webp", alt: "Real Engineering Six Module Kitchen poster", caption: "Real Engineering — Six Module Kitchen Poster (2160×3840)", aspect: "portrait" },
      { src: "/assets/projects/video-campaigns/real-eng-water-fixed.webp", alt: "Real Engineering Water Tank Fixed thumbnail", caption: "Real Engineering — Water Tank Problem Fixed Cover", aspect: "portrait" },
      { src: "/assets/projects/video-campaigns/real-eng-solar.webp", alt: "Real Engineering Solar Loss thumbnail", caption: "Real Engineering — Solar Loss Hook Cover", aspect: "portrait" },
      { src: "/assets/projects/video-campaigns/vrajvihar-festival.webp", alt: "Vraj Vihar Gujarati festival reel cover", caption: "Vraj Vihar — Festive Lifestyle Reel Cover", aspect: "portrait" },
      { src: "/assets/projects/video-campaigns/vrajvihar-client-review.webp", alt: "Vraj Vihar client review testimonial thumbnail", caption: "Vraj Vihar — Homeowner Client Review Cover", aspect: "portrait" },
      { src: "/assets/projects/video-campaigns/vrajvihar-mahisagar.webp", alt: "I Love Mahisagar reel thumbnail", caption: "Vraj Vihar — 'I Love Mahisagar' Campaign Cover", aspect: "portrait" },
    ],
  },
  {
    slug: "sundari-jewelry-commercials",
    index: "06",
    title: "Sundari & Fashion Brand Films",
    subtitle: "4K Bridal Jewellery Commercials & Jija Fashion Showroom Reels",
    primaryCategory: "Video Editing",
    categories: ["Video Editing"],
    year: "2026",
    client: "Sundari Jewellery, Jija Fashion & Retail Showrooms",
    role: "Commercial Video Editor & Color Grader",
    tools: ["4K UHD Vertical Editing", "Color Grading", "Motion Promo Overlays"],
    featured: true,
    heroImage: "/assets/videos/jewelry-cinematic-reel-poster.webp",
    hoverImage: "/assets/videos/jija-fashion-couture-poster.webp",
    heroAlt: "Sundari 4K Cinematic Bridal Jewellery Commercial Frame",
    accentColor: "#171717",
    summary:
      "A luxury retail video portfolio spanning 4K bridal emerald-and-diamond jewellery commercials, warm daylight unboxing brand films, 75%-off animated promo reels, and Jija Fashion couture lookbooks.",
    overview:
      "Shot and mastered in crisp 4K vertical resolution (2160×3840), these retail brand films balance aspirational slow-paced luxury reveals with clear promotional communication for regional jewelry and bridal couture showrooms.",
    problemStatement:
      "Jewelry and bridal boutiques need video edits that preserve delicate metallic reflections, gemstone color accuracy, and fabric embroidery while staying paced for Instagram Reels discovery.",
    objectives: [
      "Color-grade dark showroom shots so emerald and gold reflections stay luminous without crushing shadows.",
      "Combine warm narrative unboxing shots with clean closing brand logo reveals.",
      "Integrate floating UI offer bubbles and stock B-roll cleanly during promotional sale edits.",
    ],
    researchAndContext:
      "Luxury jewelry reels rely on controlled 1.5–2.5 second gliding macro reveals paired with ambient music swells, whereas promotional fashion reels leverage rhythmic cuts across multiple garments.",
    userFlowsOrSystem: [
      { step: "01", label: "Atmospheric Commercial (Sundari)", detail: "Slow-glide glass case reveal leading into close-up bridal emerald necklace showcase." },
      { step: "02", label: "Tactile Unboxing Film", detail: "Warm editorial daylight shot tracking red jewelry box presentation and stamped brand ribbon." },
      { step: "03", label: "Couture Showroom Lookbook", detail: "Jija Fashion bridal lehenga & ethnic apparel transitions timed to upbeat audio cues." },
      { step: "04", label: "75% Off Retail Hook", detail: "Presenter walk-in layered with floating offer graphics and curated stock sequences." },
    ],
    designExploration:
      "Contrasted moody obsidian tones in Sundari's flagship ad against golden-hour daylight warmth in the unboxing commercial.",
    responsiveNotes:
      "Mastered natively at 4K 9:16 vertical (2160×3840) and web-compressed to fast-streaming H.264 previews.",
    challenges:
      "Maintaining consistent skin tones and fabric colors across indoor halogen and warm LED showroom lighting.",
    outcomes: [
      { label: "4K Vertical Masters", value: "4 Dedicated Commercial & Couture Showroom Films" },
      { label: "Delivery Formats", value: "2160×3840 UHD Masters · H.264 Web Previews" },
    ],
    learnings: [
      "Pacing luxury shots slightly slower than fast meme cuts reinforces high-ticket perceived value.",
      "Consistent warm shadow balance unifies multi-angle showroom footage.",
    ],
    videos: [
      {
        src: "/assets/videos/jewelry-cinematic-reel.mp4",
        poster: "/assets/videos/jewelry-cinematic-reel-poster.webp",
        title: "Sundari — 4K Bridal Jewellery Commercial",
        duration: "0:24 Preview (0:28 Full)",
        format: "9:16 Vertical · 4K Master",
        aspect: "portrait",
      },
      {
        src: "/assets/videos/cinematic-logo-unboxing.mp4",
        poster: "/assets/videos/cinematic-logo-unboxing-poster.webp",
        title: "Velvet Box Unboxing & Brand Logo Film",
        duration: "0:20 Preview (1:05 Full)",
        format: "9:16 Vertical · 4K Master",
        aspect: "portrait",
      },
      {
        src: "/assets/videos/jija-fashion-couture.mp4",
        poster: "/assets/videos/jija-fashion-couture-poster.webp",
        title: "Jija Fashion — Bridal & Ethnic Couture Reel",
        duration: "0:20 Preview (0:56 Full)",
        format: "9:16 Vertical · 4K Master",
        aspect: "portrait",
      },
      {
        src: "/assets/videos/jewelry-75off-motion.mp4",
        poster: "/assets/videos/jewelry-75off-motion-poster.webp",
        title: "75% Off Retail Sale — Motion UI + Stock Cut",
        duration: "0:20 Preview (0:44 Full)",
        format: "9:16 Vertical · 4K Master",
        aspect: "portrait",
      },
    ],
    gallery: [
      { src: "/assets/videos/jewelry-cinematic-reel-poster.webp", alt: "Sundari bridal commercial still", caption: "Sundari — Emerald Bridal Close-Up Grade", aspect: "portrait" },
      { src: "/assets/videos/cinematic-logo-unboxing-poster.webp", alt: "Velvet box unboxing frame", caption: "Daylight Unboxing & Velvet Case Reveal", aspect: "portrait" },
      { src: "/assets/videos/jija-fashion-couture-poster.webp", alt: "Jija Fashion couture showroom frame", caption: "Jija Fashion — Bridal Couture Lookbook", aspect: "portrait" },
      { src: "/assets/videos/jewelry-75off-motion-poster.webp", alt: "Retail promo motion overlay frame", caption: "Retail Promo — Floating Animated Icon Callouts", aspect: "portrait" },
    ],
  },
  {
    slug: "crafttick-academic-system",
    index: "07",
    title: "Crafttick",
    subtitle: "EdTech Brand Identity & 9-Subject Revision Bookmark System",
    primaryCategory: "Branding",
    categories: ["Branding", "Graphic Design"],
    year: "2026",
    client: "Crafttick (Learning Made Visible)",
    role: "Brand Identity & Print System Designer",
    tools: ["Adobe Photoshop 27.2", "Brand Identity", "Print Pre-Press"],
    featured: true,
    heroImage: "/assets/projects/crafttick/stationery-card.webp",
    hoverImage: "/assets/projects/crafttick/bookmark-geography-ch1.webp",
    heroAlt: "Crafttick Brand Identity & Stationery Card",
    accentColor: "#B8EF72",
    summary:
      "A cohesive educational brand and modular revision stationery system pairing a bespoke nib-and-book checkmark emblem with nine subject-coded study bookmarks for Class 9 and Class 11 students.",
    overview:
      "Crafttick ('Learning made visible. Revision made effortless.') turns passive textbooks into active memory aids. The visual system spans the primary brand crest, corporate contact stationery, and an expandable series of lined chapter-revision bookmarks across Science, Mathematics, and Social Science.",
    problemStatement:
      "Students frequently lose key formulas, chapter dates, and quick definitions across bulky notebooks. Crafttick needed a tactile bookmark product that doubles as a structured chapter cheat-sheet without feeling visually dry.",
    objectives: [
      "Create an unmistakable educational mark blending a fountain pen nib, open book, and verification tick.",
      "Design a scalable horizontal bookmark grid with clear subject color-coding and chapter numbering.",
      "Maintain generous lined writing zones so students can hand-write personal summary notes directly inside the frame.",
    ],
    researchAndContext:
      "Mapped high-school NCERT syllabus chapters (Class 9 Social Science & Class 11 Physics, Chemistry, Biology, Mathematics) to design domain-authentic background textures—world maps for Geography, calculus proofs for Maths, periodic elements for Chemistry, and constitutional themes for Political Science.",
    userFlowsOrSystem: [
      { step: "01", label: "Brand Emblem & Wordmark", detail: "Sage badge + fountain pen + open book + crimson checkmark integrated into the 'CRAFTTICK' wordmark." },
      { step: "02", label: "Corporate Stationery", detail: "Split-layout business card featuring library photography, subtle geometric formulas, and ribbon contact tabs." },
      { step: "03", label: "Class 9 Social Science Series", detail: "Color-coded CH-1 bookmarks: Geography (Green), History (Sepia), Political Science (Gold), Economics (Teal)." },
      { step: "04", label: "Class 11 STEM Series", detail: "Sets (Mathematics), Units & Measurements (Physics), Basic Concepts of Chemistry, and The Living World (Biology)." },
    ],
    designExploration:
      "Exported in ultra-crisp print dimensions (up to 5000×1749px) to guarantee hairline notebook ruling and subtle blueprint watermark textures print cleanly at physical bookmark scale.",
    responsiveNotes:
      "Print system standardized to consistent wide bookmark proportions (~2.85:1 aspect ratio) with right-edge vertical 'CH 1' spine tabs for instant visibility sticking out of closed textbooks.",
    challenges:
      "Fitting rich subject-specific texture (equations, maps, historical silhouettes) without distracting from handwritten ink notes—resolved by framing a crisp bordered white writing card inside every header.",
    outcomes: [
      { label: "System Deliverables", value: "Brand Logo, Stationery Card & 9 Subject Bookmarks" },
      { label: "Print Specification", value: "Up to 5000×1749px Print-Ready Layout Exports" },
    ],
    learnings: [
      "Spine-oriented chapter typography ('CH 1' rotated on the outer edge) transforms ordinary bookmarks into instant index tabs.",
      "Discipline-specific color coding speeds up study recall before exams.",
    ],
    gallery: [
      { src: "/assets/projects/crafttick/stationery-card.webp", alt: "Crafttick business card design", caption: "Crafttick Brand Stationery & Tagline System", aspect: "landscape" },
      { src: "/assets/projects/crafttick/logo-mark.webp", alt: "Crafttick primary logo mark", caption: "Primary Emblem — Nib, Open Book & Checkmark", aspect: "square" },
      { src: "/assets/projects/crafttick/bookmark-cover-math.webp", alt: "Crafttick STD-11 Mathematics front bookmark", caption: "STD-11 Mathematics — Branded Bookmark Cover", aspect: "wide" },
      { src: "/assets/projects/crafttick/bookmark-sets-ch1.webp", alt: "Class 11 Mathematics Sets CH 1 bookmark", caption: "Class 11 Maths — CH 1: Sets", aspect: "wide" },
      { src: "/assets/projects/crafttick/bookmark-geography-ch1.webp", alt: "Class 9 Geography India Size and Location bookmark", caption: "Class 9 Geography — CH 1: India – Size and Location", aspect: "wide" },
      { src: "/assets/projects/crafttick/bookmark-history-ch1.webp", alt: "Class 9 History The French Revolution bookmark", caption: "Class 9 History — CH 1: The French Revolution", aspect: "wide" },
      { src: "/assets/projects/crafttick/bookmark-civics-ch1.webp", alt: "Class 9 Political Science What is Democracy bookmark", caption: "Class 9 Civics — CH 1: What Is Democracy?", aspect: "wide" },
      { src: "/assets/projects/crafttick/bookmark-economics-ch1.webp", alt: "Class 9 Economics Village Palampur bookmark", caption: "Class 9 Economics — CH 1: Story of Village Palampur", aspect: "wide" },
      { src: "/assets/projects/crafttick/bookmark-biology-ch1.webp", alt: "Class 11 Biology The Living World bookmark", caption: "Class 11 Biology — CH 1: The Living World", aspect: "wide" },
      { src: "/assets/projects/crafttick/bookmark-chemistry-ch1.webp", alt: "Class 11 Chemistry bookmark", caption: "Class 11 Chemistry — CH 1: Basic Concepts", aspect: "wide" },
      { src: "/assets/projects/crafttick/bookmark-physics-ch1.webp", alt: "Class 11 Physics Units and Measurements bookmark", caption: "Class 11 Physics — CH 1: Units and Measurements", aspect: "wide" },
    ],
  },
  {
    slug: "chai-post-craftoon-print",
    index: "08",
    title: "Chai Post Café & Craftoon",
    subtitle: "Hospitality Tri-Fold Menu, Packaging Inserts & Brand Marks",
    primaryCategory: "Branding",
    categories: ["Branding", "Graphic Design"],
    year: "2024 – 2026",
    client: "Chai Post (@chaipost_2019), Craftoon Creations, Nirvaan",
    role: "Brand & Print Designer",
    tools: ["Adobe Photoshop 24.2", "Print Layout", "Packaging Collateral"],
    featured: false,
    heroImage: "/assets/projects/chai-post-craftoon/chaipost-trifold-menu.webp",
    hoverImage: "/assets/projects/chai-post-craftoon/craftoon-bookmark-mockup.webp",
    heroAlt: "Chai Post Cafe Tri-Fold Print Menu Layout",
    accentColor: "#315BFA",
    summary:
      "Tactile print and brand collateral for regional hospitality and handmade craft brands—featuring Chai Post Café's comprehensive tri-fold menu system alongside Craftoon Creations' packaging inserts and custom wordmarks.",
    overview:
      "From bustling café tables to small-business unboxing moments, physical print shapes how customers remember local brands. This body of work brings together Chai Post's 11-category tri-fold menu boards, Craftoon Creations' playful script identity and thank-you packaging cards, and bespoke brand wordmarks like Nirvaan.",
    problemStatement:
      "Chai Post needed to organize 70+ beverage and fast-food items across chai, cold coffee, shakes, maggie, sandwiches, burgers, pizza, and frankies without overwhelming guests or compromising table portability.",
    objectives: [
      "Organize high-SKU café offerings into clear visual columns with instant price scannability.",
      "Integrate social engagement directly on the front panel via a branded Instagram QR code (@chaipost_2019).",
      "Develop warm, tactile unboxing stationery (thank-you cards & die-cut bookmarks) for Craftoon Creations.",
    ],
    researchAndContext:
      "Cafés with wide snack-and-beverage menus require rhythmic visual anchors (torn-paper section headers, mini food cutouts, dotted leader lines) so groups ordering together can scan categories effortlessly.",
    userFlowsOrSystem: [
      { step: "01", label: "Chai Post Tri-Fold System", detail: "Cover panel with kulhad chai brand mark & Instagram QR, opening into segmented drink and snack price matrices." },
      { step: "02", label: "Standalone Drink & Food Boards", detail: "High-res vertical drink poster (2480×4300) and horizontal food board (4961×3508) for wall and counter display." },
      { step: "03", label: "Craftoon Packaging Suite", detail: "Script wordmark, 3D book mockup for 'You Pawsed Here!' bookmark, and minimalist/kraft/botanical thank-you card variants." },
      { step: "04", label: "Wordmarks & Monograms", detail: "Geometric 'NIRVAAAN' hang-tag typography and ambient 'RE' monogram exploration." },
    ],
    designExploration:
      "Tested three distinct aesthetic moods for Craftoon Creations' thank-you cards—refined serif-and-script white minimalism, warm kraft aesthetic with QR review prompt, and botanical pastel stationery—giving the business flexible options across product lines.",
    responsiveNotes:
      "Engineered in high-DPI print dimensions (up to 5315×4724px for the folding menu) alongside 1000×1000 digital product mockups.",
    challenges:
      "Preventing visual fatigue across 11 menu categories; solved with clean white ribbon category headers, dotted price leaders, and warm dusty-rose vs. wood-grain contrast panels.",
    outcomes: [
      { label: "Menu Architecture", value: "11 Menu Categories Structured for Print Scanning" },
      { label: "Brand Touchpoints", value: "Tri-Fold Menus, QR Packaging Inserts, Bookmarks & Hang Tags" },
    ],
    learnings: [
      "Dotted leader lines and high-contrast section headers double scanning speed on dense hospitality menus.",
      "Designing real-world unboxing mockups helps small brands visualize customer experience early.",
    ],
    gallery: [
      { src: "/assets/projects/chai-post-craftoon/chaipost-trifold-menu.webp", alt: "Chai Post folding menu spread", caption: "Chai Post (@chaipost_2019) — Print Tri-Fold Menu (5315×4724px)", aspect: "landscape" },
      { src: "/assets/projects/chai-post-craftoon/chaipost-drinks-menu.webp", alt: "Chai Post beverage poster", caption: "Chai Post — Vertical Beverage Menu Board", aspect: "portrait" },
      { src: "/assets/projects/chai-post-craftoon/chaipost-food-menu.webp", alt: "Chai Post food menu board", caption: "Chai Post — Landscape Snacks & Fast Food Spread", aspect: "landscape" },
      { src: "/assets/projects/chai-post-craftoon/craftoon-bookmark-mockup.webp", alt: "Craftoon You Pawsed Here bookmark mockup", caption: "Craftoon Creations — 'You Pawsed Here!' Bookmark Mockup", aspect: "square" },
      { src: "/assets/projects/chai-post-craftoon/craftoon-wordmark.webp", alt: "Craftoon Creations script logo", caption: "Craftoon Creations — Script & Monogram Identity", aspect: "square" },
      { src: "/assets/projects/chai-post-craftoon/thank-you-minimal.webp", alt: "Minimalist thank you card insert", caption: "Thank You Card Exploration A — Clean Editorial", aspect: "landscape" },
      { src: "/assets/projects/chai-post-craftoon/thank-you-kraft.webp", alt: "Kraft QR thank you card insert", caption: "Thank You Card Exploration B — Kraft & QR Review", aspect: "landscape" },
      { src: "/assets/projects/chai-post-craftoon/thank-you-botanical.webp", alt: "Botanical thank you card insert", caption: "Thank You Card Exploration C — Botanical Motif", aspect: "landscape" },
      { src: "/assets/projects/chai-post-craftoon/nirvaan-wordmark.webp", alt: "Nirvaan geometric wordmark hang tag", caption: "Nirvaan — Minimalist Geometric Hang Tag Wordmark", aspect: "wide" },
      { src: "/assets/projects/chai-post-craftoon/re-monogram.webp", alt: "Re monogram atmospheric visual", caption: "Atmospheric Monogram Identity Exploration", aspect: "square" },
    ],
  },
  {
    slug: "avance-commercial-campaigns",
    index: "09",
    title: "Avance & Commercial Product Campaigns",
    subtitle: "Multi-Format Skincare Ads & Studio Product Manipulations",
    primaryCategory: "Graphic Design",
    categories: ["Graphic Design"],
    year: "2023 – 2025",
    client: "Avance Skincare & Commercial Portfolio",
    role: "Graphic & Visual Manipulation Designer",
    tools: ["Adobe Photoshop (CC 2019 – 24.2)", "Lighting & Compositing"],
    featured: false,
    heroImage: "/assets/projects/commercial-campaigns/casio-watch-composite.webp",
    hoverImage: "/assets/projects/commercial-campaigns/bellavita-perfume-poster.webp",
    heroAlt: "Casio Timepiece Surreal Highway Composite Advertising Poster",
    accentColor: "#171717",
    summary:
      "A conversion-focused commercial advertising suite spanning multi-size skincare campaign banners for Avance alongside studio photo-manipulated posters for watches, fragrance, audio gear, and footwear.",
    overview:
      "Effective product advertising depends on adapting one visual promise seamlessly across placements. For Avance Age-Defying Night Cream, I produced coordinated 1800×800 web banners and 720×1280 mobile story creatives—complemented by standalone luxury product manipulation studies.",
    problemStatement:
      "Digital commerce brands require creative assets that stay unmistakably cohesive across desktop hero carousels, horizontal ad banners, and vertical mobile story feeds without cropping off product details or CTAs.",
    objectives: [
      "Build an adaptable campaign system for Avance across 1800×800 landscape banners and 720×1280 vertical stories.",
      "Explore dramatic studio lighting, water/milk splashes, perspective composites, and moody rim-lit product manipulation.",
      "Keep headline hierarchy, benefit badges, and BUY NOW triggers immediately scannable within 1–2 seconds.",
    ],
    researchAndContext:
      "Skincare campaigns benefit from tactile texture cues (cream swirl, milk splash, skin close-ups) balanced against clean, breathable negative space so clinical claims remain trustworthy.",
    userFlowsOrSystem: [
      { step: "01", label: "Desktop Leaderboard Series", detail: "Three 1800×800 Avance variations: deep navy curved hero, blush milk-splash floating jar, and portrait model integration." },
      { step: "02", label: "Mobile Story Adaptations", detail: "Two 720×1280 vertical compositions preserving top headline hierarchy and grounded lower product placement." },
      { step: "03", label: "Luxury & Studio Composites", detail: "BellaVita G.O.A.T. perfume rim-lighting, Casio highway-dial surrealism, Palmolive botanical podium, and Imiki T11 earbuds." },
    ],
    designExploration:
      "Investigated multiple visual atmospheres across product verticals: matte obsidian studio curves for BellaVita Luxury, surreal architectural highway perspective merged inside a Casio watch dial, and dynamic kinetic motion streaks for Nike sneakers.",
    responsiveNotes:
      "Native deliverables crafted across 1800×800 web headers, 720×1280 vertical mobile stories, 1000×1000 social squares, and 1920×1080 widescreen visuals.",
    challenges:
      "Maintaining realistic reflections, shadows, and color-temperature matching when compositing separate product shots into atmospheric backdrops.",
    outcomes: [
      { label: "Campaign Creatives", value: "5 Avance Multi-Format Ads & 7 Studio Product Composites" },
      { label: "Formats Delivered", value: "Web Headers (1800×800), Vertical Stories (720×1280) & Squares" },
    ],
    learnings: [
      "Building modular headline + jar + CTA layers allows rapid re-layout from 1800×800 desktop banners to 720×1280 mobile stories.",
      "Subtle ground reflections anchor floating studio jars convincingly onto minimal backgrounds.",
    ],
    gallery: [
      { src: "/assets/projects/commercial-campaigns/avance-splash-banner.webp", alt: "Avance night cream splash banner", caption: "Avance Campaign — Floating Jar & Cream Splash Banner (1800×800)", aspect: "wide" },
      { src: "/assets/projects/commercial-campaigns/avance-hero-banner.webp", alt: "Avance skincare male model banner", caption: "Avance Campaign — All-In-One Hero Banner (1800×800)", aspect: "wide" },
      { src: "/assets/projects/commercial-campaigns/avance-model-banner.webp", alt: "Avance liposome technology banner", caption: "Avance Campaign — Liposome Technology Banner (1800×800)", aspect: "wide" },
      { src: "/assets/projects/commercial-campaigns/avance-story-01.webp", alt: "Avance vertical story ad", caption: "Avance Mobile Story Creative (720×1280)", aspect: "portrait" },
      { src: "/assets/projects/commercial-campaigns/avance-story-02.webp", alt: "Avance second mobile story ad", caption: "Avance Youthful Skin Story Variant (720×1280)", aspect: "portrait" },
      { src: "/assets/projects/commercial-campaigns/bellavita-perfume-poster.webp", alt: "BellaVita Luxury GOAT perfume poster", caption: "BellaVita Luxury G.O.A.T. — Studio Lighting Manipulation", aspect: "square" },
      { src: "/assets/projects/commercial-campaigns/casio-watch-composite.webp", alt: "Casio watch surreal highway composite", caption: "Casio Timepiece — Surreal Highway Perspective Composite", aspect: "square" },
      { src: "/assets/projects/commercial-campaigns/coffee-splash-ad.webp", alt: "Coffee 3D splash poster", caption: "Artisanal Coffee — 3D Motion Splash Poster", aspect: "square" },
      { src: "/assets/projects/commercial-campaigns/herbal-shampoo-ad.webp", alt: "Herbal shampoo green podium poster", caption: "Herbal Care — Botanical Studio Podium Creative", aspect: "square" },
      { src: "/assets/projects/commercial-campaigns/imiki-earbuds-ad.webp", alt: "Imiki T11 wireless earbuds poster", caption: "Imilab Imiki T11 — True Wireless Audio Ad", aspect: "square" },
      { src: "/assets/projects/commercial-campaigns/smartwatch-fitness-ad.webp", alt: "Smart watch Stay Active poster", caption: "Smart Wearable — 'Stay Active' Product Poster", aspect: "landscape" },
      { src: "/assets/projects/commercial-campaigns/nike-sneaker-poster.webp", alt: "Nike Sport Sneakers diagonal poster", caption: "Sport Sneakers — Diagonal Motion Poster", aspect: "landscape" },
    ],
  },
  {
    slug: "loppy-gcet-client-print",
    index: "10",
    title: "Loppy Interior, Visa Synergy & GCET",
    subtitle: "Client Print Collateral, B2B SaaS Flyers & University Posters",
    primaryCategory: "Graphic Design",
    categories: ["Graphic Design", "Branding"],
    year: "2024 – 2026",
    client: "Loppy Interior (Anand), Visa Synergy, GCET / CVM University",
    role: "Graphic & Print Collateral Designer",
    tools: ["Adobe Photoshop 22.5 – 27.2", "Print Layout & Cartographic Styling"],
    featured: false,
    heroImage: "/assets/projects/client-print-collateral/loppy-interior-front.webp",
    hoverImage: "/assets/projects/client-print-collateral/loppy-interior-anand-map.webp",
    heroAlt: "Loppy Interior Two-Sided Print Brochure Front Cover",
    accentColor: "#315BFA",
    summary:
      "Real-world client communication pieces spanning Loppy Interior's two-sided Anand showroom brochure and project map, Visa Synergy's B2B immigration CRM flyers, and official event posters for GCET (CVM University).",
    overview:
      "Good client design speaks directly to local context. For Loppy Interior in Vallabh Vidyanagar, Anand, I designed both the front architectural brochure and a custom back-side city presence map pinpointing ongoing and completed interior sites across Anand, Karamsad, Bakrol, and Vidyanagar. For Visa Synergy and GCET (CVM University), I crafted structured B2B SaaS spec sheets and cultural/academic event posters.",
    problemStatement:
      "Local service firms and B2B software teams struggle to communicate multi-point credibility (completed sites, 15+ years expertise, 12+ software modules) in a single glanceable flyer or Instagram post.",
    objectives: [
      "Pair aspirational interior photography with localized geographic proof on Loppy Interior's duplex handout.",
      "Transform Visa Synergy's dense immigration CRM feature matrix into scannable icon modules.",
      "Design official institutional posters honoring GCET & CVM University branding guidelines.",
    ],
    researchAndContext:
      "Vallabh Vidyanagar and Anand homeowners respond strongly to recognizable neighborhood landmarks (Bakrol, Mota Bazaar, Karamsad, Ganesh Chokdi, Jitodiya) when evaluating an interior contractor's local footprint.",
    userFlowsOrSystem: [
      { step: "01", label: "Loppy Interior Duplex Flyer", detail: "Front architectural pitch ('Design Your Way of Living') paired with back-side color-coded Anand site presence map." },
      { step: "02", label: "Visa Synergy CRM Collateral", detail: "Multiple A4 flyers and widescreen banners detailing Points Calculator, Assessment Reports, Job Bank & Leads CRM." },
      { step: "03", label: "GCET / CVM Institutional Posters", detail: "Official Ram Navami vertical story/poster and 'Celebrating 25 Years of Kargil War' campus auditorium notice." },
    ],
    designExploration:
      "Applied geometric hexagon overlays, crisp location pin markers, and dual-header institutional logo lockups (GCET + CVM University) to match each client's distinct tone—architectural warmth vs. corporate SaaS clarity vs. campus reverence.",
    responsiveNotes:
      "Prepared across print-ready portrait brochure ratios (1654×2480 & A4 2480×3508), square cultural cards (3508×3508), and 1080×1920 campus story formats.",
    challenges:
      "Distilling 14+ Visa Synergy CRM software modules onto a single A4 print page without losing breathing room, solved via alternating modular grid cards and clear icon headers.",
    outcomes: [
      { label: "Client Collaborations", value: "Loppy Interior, Visa Synergy & GCET (CVM University)" },
      { label: "Print Deliverables", value: "Duplex Brochures, A4 SaaS Flyers & Institutional Event Posters" },
    ],
    learnings: [
      "Localized cartography (pinpointing real neighborhoods) immediately strengthens service-business trust over generic stock badges.",
      "Institutional college design teaches strict alignment around co-branded crests and auditorium logistics.",
    ],
    gallery: [
      { src: "/assets/projects/client-print-collateral/loppy-interior-front.webp", alt: "Loppy Interior front flyer", caption: "Loppy Interior (Anand) — Front Architectural Flyer", aspect: "portrait" },
      { src: "/assets/projects/client-print-collateral/loppy-interior-anand-map.webp", alt: "Loppy Interior Anand city project map", caption: "Loppy Interior — Back Side Anand City Project Footprint Map", aspect: "portrait" },
      { src: "/assets/projects/client-print-collateral/visa-synergy-flyer-01.webp", alt: "Visa Synergy A4 CRM flyer", caption: "Visa Synergy — Immigration CRM Feature Matrix Flyer", aspect: "portrait" },
      { src: "/assets/projects/client-print-collateral/visa-synergy-flyer-02.webp", alt: "Visa Synergy blue modules flyer", caption: "Visa Synergy — Whitelabel CRM Overview Flyer", aspect: "portrait" },
      { src: "/assets/projects/client-print-collateral/visa-consultant-grid.webp", alt: "Visa consultant CRM square graphic", caption: "Visa Consultant — Multi-Country CRM Social Graphic", aspect: "square" },
      { src: "/assets/projects/client-print-collateral/visa-web-banner.webp", alt: "Visa business growth web banner", caption: "Visa Business Software — Widescreen Hero Banner", aspect: "landscape" },
      { src: "/assets/projects/client-print-collateral/gcet-ram-navami.webp", alt: "GCET CVM University Ram Navami poster", caption: "GCET & CVM University — Ram Navami Campus Poster", aspect: "portrait" },
      { src: "/assets/projects/client-print-collateral/gcet-kargil-war.webp", alt: "GCET 25 Years of Kargil War event poster", caption: "GCET — 25 Years of Kargil War Auditorium Event Poster", aspect: "square" },
      { src: "/assets/projects/client-print-collateral/mahashivratri-poster.webp", alt: "Maha Shivratri celebratory poster", caption: "Maha Shivratri — Devotional Atmospheric Poster", aspect: "square" },
    ],
  },
  {
    slug: "web-commerce-explorations",
    index: "11",
    title: "Editorial Flagship Web Concepts",
    subtitle: "Split-Canvas Luxury Watch, Beverage & Dark Web3 Interfaces",
    primaryCategory: "Web Design",
    categories: ["Web Design", "UI/UX Design"],
    year: "2023",
    client: "Self-Initiated Web Design Studies",
    role: "Web & Visual UI Designer",
    tools: ["Adobe Photoshop", "Grid & Split-Layout Composition"],
    featured: false,
    heroImage: "/assets/projects/web-concepts/porsche-watch-web.webp",
    hoverImage: "/assets/projects/web-concepts/nft-bazar-web.webp",
    heroAlt: "Split-Screen Watch Web Interface Concept",
    accentColor: "#171717",
    summary:
      "Three distinct widescreen web interface compositions exploring split-screen editorial tension, beverage personalization, and dark-mode digital marketplace hero framing.",
    overview:
      "A curated collection of 1920×1080 web hero studies investigating how contrasting palettes, oversized type-behind-object layering, and focused sidebars shape first-impression product storytelling.",
    problemStatement:
      "Standard SaaS and retail templates rely on repetitive left-copy / right-image splits. These studies explore bolder spatial choreography tailored to each brand category.",
    objectives: [
      "Test asymmetric 50/50 split-canvas geometry with centered sculptural typography and watch photography.",
      "Prototype an inline beverage size selector (Short / Tall / Grande) paired with a vertical menu rail.",
      "Explore high-contrast dark mode glass cards and neon cyan CTAs for an NFT collectibles marketplace.",
    ],
    researchAndContext:
      "Each study isolates a single high-converting landing viewport (16:9 desktop) to test visual hierarchy, focal contrast, and navigational simplicity before full multi-page expansion.",
    userFlowsOrSystem: [
      { step: "01", label: "Chronograph Split Hero", detail: "50/50 cool grey vs. charcoal canvas anchored by centered timepiece over oversized 'PORSCHE' backdrop type." },
      { step: "02", label: "Beverage Selector Canvas", detail: "Asymmetric white/forest-green frame integrating cup size toggle icons and vertical drink selector list." },
      { step: "03", label: "Dark Collectibles Marketplace", detail: "Black Panther NFT bid preview card floating beside bold headline typography and outlined ghost type." },
    ],
    designExploration:
      "Experimented with overlapping layers—placing typography behind physical products to create editorial magazine depth, while keeping navigation strictly minimal at the top edge.",
    responsiveNotes:
      "Composed natively for 1920×1080 desktop monitors; adaptable to vertical stack breakpoints by collapsing the 50/50 background split into alternating full-width bands.",
    challenges:
      "Ensuring secondary UI controls (carousel arrows, price labels, bid stats) remain legible when spanning bright/dark split seams.",
    outcomes: [
      { label: "Web Studies", value: "3 full-bleed 1920×1080 hero architectures" },
      { label: "Focus", value: "Typography layering, color contrast & focal anchoring" },
      { label: "Evolution", value: "Directly informed live website builds (NOVEXA & Sarita Pujari)" },
    ],
    learnings: [
      "Layering oversized display letters behind foreground product renders dramatically improves focal lock.",
      "Vertical selector rails eliminate nested dropdown clutter for single-category menus.",
    ],
    gallery: [
      { src: "/assets/projects/web-concepts/porsche-watch-web.webp", alt: "Watch web page UI split layout", caption: "Special Edition Chronograph — 50/50 Split Web Hero", aspect: "landscape" },
      { src: "/assets/projects/web-concepts/starbucks-menu-web.webp", alt: "Starbucks Ice Frappuccino web UI", caption: "Coffee Beverage Selector & Vertical Drink Rail", aspect: "landscape" },
      { src: "/assets/projects/web-concepts/nft-bazar-web.webp", alt: "Dark mode NFT marketplace hero", caption: "Dark Mode Collectibles Marketplace Hero Concept", aspect: "landscape" },
      { src: "/assets/projects/web-concepts/studio-launch-banner.webp", alt: "Creative studio launch teaser graphic", caption: "Creative Studio Launch Teaser Composition", aspect: "landscape" },
    ],
  },
  {
    slug: "kinetic-type-motion-lab",
    index: "12",
    title: "Kinetic Type, Self-Brand & Process Lab",
    subtitle: "Typography Studies, Motion Intro & Photoshop Breakdown Reels",
    primaryCategory: "Creative Experiments",
    categories: ["Creative Experiments", "Branding", "Video Editing"],
    year: "2021 – 2026",
    client: "Personal Identity & Experimental Studio",
    role: "Visual Designer & Motion Explorer",
    tools: ["Adobe Photoshop", "Motion Title Animation", "Screen-Recorded Process"],
    featured: false,
    heroImage: "/assets/brand/krish-card-mockup.webp",
    hoverImage: "/assets/projects/creative-lab/type-shadow.webp",
    heroAlt: "Krish Patel Personal Business Card Mockup Presentation",
    accentColor: "#315BFA",
    summary:
      "Experimental typography, personal brand artifacts, and recorded Photoshop workflow breakdowns tracing how my visual design craft evolved from early 2021 experiments into clean editorial systems.",
    overview:
      "Behind every polished client deliverable lies continuous visual experimentation. This archive brings together my personal designer identity system (business card front, back, and 3D presentation), typographic optical illusions ('DESIGN', 'SHADOW', 'FROZEN', 'KRISH' chromatic glitch), and screen-recorded process videos demonstrating layer masking and perspective projection inside Photoshop.",
    problemStatement:
      "Static final JPEGs rarely reveal the craft, layer discipline, and typographic distortion techniques happening inside the canvas.",
    objectives: [
      "Test pure typographic optical contrast—sliced gradient masks ('DESIGN'), vanishing-point cast shadows ('SHADOW'), and motion-blurred warmth ('FROZEN').",
      "Document live Photoshop layer construction via compact process reels.",
      "Design a tangible personal identity card uniting vibrant geometric accents with clear contact utility.",
    ],
    researchAndContext:
      "Early 2021–2023 experiments laid the technical Photoshop foundation—clipping masks, displacement glitches, and rim-lit portrait compositing—that later enabled fast execution on client UI and advertising projects.",
    userFlowsOrSystem: [
      { step: "01", label: "Optical Type Studies", detail: "'DESIGN' diagonal slice gradient, 'SHADOW' vanishing-point perspective floor projection, and 'FROZEN' directional blur." },
      { step: "02", label: "Photoshop Process Reels", detail: "Real-time screen recordings ('cut effect' & 'shadow effect') capturing exact layer execution." },
      { step: "03", label: "Krish Patel® Brand Stationery", detail: "Personal designer stationery featuring electric-blue typography and a bright geometric brand system." },
      { step: "04", label: "Gaming & Panoramic Experiments", detail: "Esports tournament visuals, Valorant character type integration, and 3840×1080 dual-monitor space poster." },
    ],
    designExploration:
      "Contrasted stark monochrome scratch textures ('KRISH' glitch & 'VALORANT') against bright geometric personal stationery and glowing neon 3D title animation.",
    responsiveNotes:
      "Includes ultra-wide 3840×1080 panoramic wallpaper formatting, 1000×1000 square typographic posters, and 16:9 3D motion title intro.",
    challenges:
      "Keeping heavy grunge textures and glitch offsets crisp without sacrificing instant readability of letterforms.",
    outcomes: [
      { label: "Experiments Included", value: "11 typography/poster studies + 3 motion/process clips" },
      { label: "Process Proof", value: "Live Photoshop canvas screen recordings included" },
      { label: "Playground Lab", value: "Also interactive on the /playground CSS sandbox" },
    ],
    learnings: [
      "Mastery of layer masks, perspective warps, and optical contrast in Photoshop translates directly into stronger UI visual hierarchy.",
      "Recording short design breakdowns communicates craft transparency to design teams and clients.",
    ],
    videos: [
      {
        src: "/assets/videos/krish-motion-intro.mp4",
        poster: "/assets/videos/krish-motion-intro-poster.webp",
        title: "KRISH PATEL — 3D Light-Sweep Motion Intro",
        duration: "0:14",
        format: "16:9 Landscape · Motion Title",
        aspect: "landscape",
      },
      {
        src: "/assets/videos/design-type-timelapse.mp4",
        poster: "/assets/videos/design-type-timelapse-poster.webp",
        title: "'DESIGN' Diagonal Slice — Photoshop Process Reel",
        duration: "0:17",
        format: "9:16 Process Recording",
        aspect: "portrait",
      },
      {
        src: "/assets/videos/shadow-type-timelapse.mp4",
        poster: "/assets/videos/shadow-type-timelapse-poster.webp",
        title: "'SHADOW' Perspective Cast — Photoshop Process Reel",
        duration: "0:08",
        format: "9:16 Process Recording",
        aspect: "portrait",
      },
    ],
    gallery: [
      { src: "/assets/brand/krish-card-mockup.webp", alt: "Krish Patel stacked business card mockup", caption: "Krish Patel Designer — 3D Business Card Mockup", aspect: "square" },
      { src: "/assets/brand/krish-card-front.webp", alt: "Krish Patel business card front", caption: "Personal Card Front — Electric Blue & Geometric Palette", aspect: "landscape" },
      { src: "/assets/projects/creative-lab/type-shadow.webp", alt: "SHADOW perspective typography experiment", caption: "Perspective Cast Typography — 'SHADOW'", aspect: "square" },
      { src: "/assets/projects/creative-lab/type-design.webp", alt: "DESIGN diagonal gradient slice typography", caption: "Diagonal Gradient Slice — 'DESIGN'", aspect: "square" },
      { src: "/assets/projects/creative-lab/type-frozen.webp", alt: "FROZEN motion blur typography", caption: "Directional Motion Blur — 'FROZEN'", aspect: "square" },
      { src: "/assets/projects/creative-lab/type-krish-glitch.webp", alt: "KRISH chromatic aberration glitch poster", caption: "Chromatic Glitch Typography — 'KRISH'", aspect: "square" },
      { src: "/assets/projects/creative-lab/type-valorant.webp", alt: "Valorant character typography integration", caption: "Character Depth & Type Layering — Valorant", aspect: "square" },
      { src: "/assets/projects/creative-lab/portrait-type-blend.webp", alt: "Self-portrait typography blend", caption: "Self-Portrait & Kinetic Type Integration", aspect: "square" },
      { src: "/assets/projects/creative-lab/space-panoramic.webp", alt: "Panoramic 3840x1080 space astronaut poster", caption: "Dual-Monitor Space Editorial Banner (3840×1080)", aspect: "wide" },
      { src: "/assets/projects/creative-lab/esports-underdog-poster.webp", alt: "NBA Esports tournament poster", caption: "Esports Championship Composite Poster", aspect: "landscape" },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
