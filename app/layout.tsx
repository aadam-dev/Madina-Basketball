/**
 * Root Layout Component
 * 
 * The root layout wraps all pages in the application.
 * It provides:
 * - Global font configuration (Poppins)
 * - SEO metadata
 * - Site wrapper (Header/Footer for public pages)
 * 
 * Admin routes are handled separately in app/admin/layout.tsx
 */

import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import SiteWrapper from "@/components/SiteWrapper";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import { I18nProvider } from "@/lib/i18n/client";
import { getLocale } from "@/lib/i18n/server";

/**
 * Poppins font configuration
 * 
 * Optimized for performance:
 * - Only loads necessary font weights (400, 600, 700)
 * - display: "swap" prevents invisible text during font load
 * - preload: true for faster initial render
 */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap", // Show fallback font until Poppins loads
  preload: true, // Preload font for faster rendering
});

/**
 * SEO Metadata
 * Used for search engines and social media sharing
 */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://madinabball.vercel.app";

const SITE_NAME = "Madina Basketball";
const DEFAULT_TITLE = "Madina Basketball | Community-Built Court in Madina, Accra";
const DEFAULT_DESCRIPTION =
  "Madina Basketball is a community-built, community-run basketball court in Libya Quarters, Madina (Accra, Ghana) — now active with free registration, youth training, pick-up games, kids programs, court bookings, and transparent fundraising.";
const OG_IMAGE = "/images/journey/after/hero-court.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Madina Basketball",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Madina Basketball",
    "basketball court Accra",
    "basketball Madina",
    "basketball Ghana",
    "Libya Quarters",
    "community basketball",
    "youth basketball Accra",
    "basketball training Accra",
    "kids basketball Ghana",
    "book basketball court Accra",
    "pick-up basketball Accra",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "sports",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_GB",
    url: "/",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "The Madina Basketball court in Libya Quarters, Accra",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: '/images/logo/madina-basketball-logo.png',
    shortcut: '/images/logo/madina-basketball-logo.png',
    apple: '/images/logo/madina-basketball-logo.png',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'MBB Score',
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

/**
 * Root Layout
 * 
 * Wraps all pages with:
 * - HTML structure
 * - Font variables
 * - SiteWrapper (conditionally adds Header/Footer)
 * 
 * Note: Admin routes have their own layout in app/admin/layout.tsx
 * and will not receive Header/Footer from SiteWrapper
 */
/**
 * Organization + sports-venue structured data (JSON-LD) so search engines and
 * knowledge panels understand what Madina Basketball is, where it is, and how
 * to reach it.
 */
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: SITE_NAME,
  description: DEFAULT_DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo/madina-basketball-logo.png`,
  image: `${SITE_URL}${OG_IMAGE}`,
  sport: "Basketball",
  isAccessibleForFree: true,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Libya Quarters",
    addressLocality: "Madina, Accra",
    addressRegion: "Greater Accra",
    addressCountry: "GH",
  },
  areaServed: "Accra, Ghana",
  knowsAbout: ["Basketball", "Youth development", "Community sports"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = getLocale();
  return (
    <html lang={locale} className="scroll-smooth">
      <body className={`${poppins.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <I18nProvider locale={locale}>
          <ServiceWorkerRegistration />
          <SiteWrapper>{children}</SiteWrapper>
        </I18nProvider>
      </body>
    </html>
  );
}
