import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Sora: headings, hero, cards, buttons. Plus Jakarta Sans: body and forms. Instrument Serif italic: accent words.
const sora = localFont({
  src: [
    { path: "./fonts/Sora-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Sora-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Sora-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Sora-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sora",
  display: "swap",
});
const instrument = localFont({
  src: "./fonts/InstrumentSerif-Italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
  display: "swap",
});
const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
  display: "swap",
});
import { siteConfig } from "@/data/site-config";
import CursorLayer from "@/components/CursorLayer";
import IntroLoader from "@/components/IntroLoader";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080d19",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    url: siteConfig.url,
    description: siteConfig.seo.description,
    sameAs: Object.values(siteConfig.social).filter(Boolean),
  };

  return (
    <html lang="en" className={`${sora.variable} ${jakarta.variable} ${instrument.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#work"
          className="label fixed left-4 top-4 z-[95] -translate-y-24 rounded-full bg-signal px-4 py-3 text-ink focus:translate-y-0"
        >
          Skip to work
        </a>
        <IntroLoader />
        <CursorLayer />
        <ScrollProgress />
        <div className="grain" aria-hidden="true" />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
