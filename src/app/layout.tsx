import type { Metadata } from "next";
import "./globals.css";
import { IBM_Plex_Mono, Inter, Newsreader } from "next/font/google";
import { cn } from "@/lib/utils";
import { withSiteBasePath } from "@/lib/site-path";
import { siteDescription, siteName, siteOrigin } from "@/lib/site-meta";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
// Editorial serif for headings and a mono for small labels.
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", style: ["normal", "italic"] });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: "Cornell AI-Ready Workforce Initiative | Researching Learning and Assessment for Work with AI",
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "AI-ready workforce",
    "AI fluency",
    "AI fluency assessment",
    "relational fluency",
    "adaptive flexibility",
    "work simulations",
    "simulation-based assessment",
    "performance-based assessment",
    "formative assessment",
    "skills-based hiring",
    "upskilling",
    "open source",
    "Cornell University",
  ],
  authors: [{ name: siteName, url: siteOrigin }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName,
    url: "/",
    title: "Cornell AI-Ready Workforce Initiative",
    description: siteDescription,
    locale: "en_US",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Cornell AI-Ready Workforce Initiative: researching learning, assessment, and credentials for work with AI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cornell AI-Ready Workforce Initiative",
    description: siteDescription,
    images: ["/images/og-image.jpg"],
  },
  verification: { google: "Ycj016SzZ2_79OhaX9LBAjPongTLDOCimuV93WCe5QM" },
  icons: {
    icon: [{ url: withSiteBasePath("/favicon.png"), type: "image/png" }],
    apple: [{ url: withSiteBasePath("/favicon.png"), type: "image/png" }],
  },
};

// Structured data so search engines know who runs the site and what it is.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ResearchProject", "Organization"],
      "@id": `${siteOrigin}/#organization`,
      name: siteName,
      alternateName: ["AI-Ready Workforce", "Cornell AI-Ready Workforce", "AIW"],
      url: siteOrigin,
      logo: `${siteOrigin}/images/aiw-logo.png`,
      description: siteDescription,
      parentOrganization: { "@type": "CollegeOrUniversity", name: "Cornell University", url: "https://www.cornell.edu" },
      funder: [
        { "@type": "Organization", name: "Laude Institute" },
        { "@type": "Organization", name: "Cornell Center for Social Sciences" },
      ],
      knowsAbout: ["AI fluency", "Relational fluency", "Adaptive flexibility", "Simulation-based assessment", "Formative assessment", "Workforce development"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Computing and Information Science Building 363",
        addressLocality: "Ithaca",
        addressRegion: "NY",
        addressCountry: "US",
      },
      sameAs: ["https://github.com/Cornell-AI-Ready-Workforce"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteOrigin}/#website`,
      url: siteOrigin,
      name: siteName,
      publisher: { "@id": `${siteOrigin}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable, newsreader.variable, plexMono.variable)}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {children}
      </body>
    </html>
  );
}
