import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { CONTACT_CONFIG } from "@/data/contact";
import { EDUCATION, SITE_META } from "@/data/profile";
import "./globals.css";

const plusJakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  variable: "--font-general-sans",
  display: "swap",
  weight: "500 800",
});

const manrope = localFont({
  src: "./fonts/Manrope-Variable.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "400 700",
});

const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "400 600",
});

export const viewport: Viewport = {
  themeColor: "#F5F3EE",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://krishpatel.design"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: `${SITE_META.brand} — Multidisciplinary Designer & Creative Developer`,
    template: `%s | ${SITE_META.brand}`,
  },
  description: SITE_META.subheadline,
  keywords: [
    "Krish Patel",
    "UI/UX Designer",
    "Graphic Designer",
    "Video Editor",
    "Social Media Manager",
    "Vibe Coder",
    "Website Builder",
    "Creative Developer",
    "Charutar Vidya Mandal University",
    "CVM University",
    "MysteryDigiWebs",
  ],
  openGraph: {
    type: "website",
    title: `${SITE_META.brand} — ${SITE_META.headline}`,
    description: SITE_META.subheadline,
    siteName: SITE_META.brand,
    images: [
      {
        url: "/assets/projects/live-sites/novexa-desktop-hero.webp",
        width: 1920,
        height: 1200,
        alt: "Krish Patel Creative Portfolio & Live Website Builds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_META.brand} — Multidisciplinary Designer & Vibe Coder`,
    description: SITE_META.subheadline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: CONTACT_CONFIG.name,
    url: CONTACT_CONFIG.portfolioUrl,
    email: CONTACT_CONFIG.mailtoHref,
    jobTitle: "Multidisciplinary Designer & Creative Developer",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: EDUCATION.university,
    },
    sameAs: [
      CONTACT_CONFIG.linkedinUrl,
      CONTACT_CONFIG.instagramUrl,
      "https://novexaagency.com/",
      "https://sarita-pujari-portfolio.vercel.app/",
    ],
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${manrope.variable} ${inter.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
