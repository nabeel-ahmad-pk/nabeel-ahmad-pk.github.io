import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Nav from "@/components/navigation/Nav";
import Footer from "@/components/sections/Footer";
import Cursor from "@/components/cursor/Cursor";
import Terminal from "@/components/terminal/Terminal";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { profile } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap", weight: ["400", "500", "600", "700"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb", display: "swap" });

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nabeel Ahmad | Senior Software Engineer | Full Stack & AI",
    template: "%s | Nabeel Ahmad",
  },
  description:
    "Nabeel Ahmad is a Senior Software Engineer specializing in full-stack development, AI-powered applications, RAG systems, SaaS platforms, microservices, and cloud engineering.",
  applicationName: "Nabeel Ahmad — Portfolio",
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  keywords: [
    "Nabeel Ahmad",
    "Senior Software Engineer",
    "Full Stack Developer",
    "AI Engineer",
    "RAG",
    "LLM",
    "Next.js",
    "Django",
    "FastAPI",
    "Lahore",
    "SaaS",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Nabeel Ahmad",
    title: "Nabeel Ahmad | Senior Software Engineer | Full Stack & AI",
    description:
      "Senior Software Engineer building scalable SaaS platforms, intelligent AI systems, and production-grade digital products.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nabeel Ahmad | Senior Software Engineer",
    description:
      "Full stack, AI systems, RAG pipelines, and SaaS platforms — engineered for production.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07090d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  url: siteUrl,
  sameAs: [profile.github, ...(profile.linkedin ? [profile.linkedin] : [])],
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  knowsAbout: [
    "Full Stack Engineering",
    "Artificial Intelligence",
    "Retrieval-Augmented Generation",
    "Distributed Systems",
    "Cloud Infrastructure",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Gujrat",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="noise min-h-screen bg-base text-ink antialiased">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SmoothScroll />
        <Cursor />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Terminal />
      </body>
    </html>
  );
}
