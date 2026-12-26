import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./leadership.css";
import { resume } from "@/data/resume";

const siteUrl = "https://poojakira.github.io/Pooja_Kiran_Portfolio_Website";
const socialImage = `${siteUrl}/pooja-portrait.webp`;
const title = `Pooja Kiran | ${resume.headline}`;
const description = "Technical Program Manager with 3+ years of industry experience in client software delivery. Case studies on partner integration, customer discovery, security governance and release delivery, plus AI agent security products.";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title,
  description,
  alternates: { canonical: `${siteUrl}/` },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true }
  },
  manifest: `${siteUrl}/site.webmanifest`,
  openGraph: {
    title,
    description,
    url: `${siteUrl}/`,
    siteName: "Pooja Kiran",
    type: "website",
    images: [{ url: socialImage, alt: "Pooja Kiran" }]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage]
  },
  icons: { icon: "/Pooja_Kiran_Portfolio_Website/favicon.svg" }
};

export const viewport: Viewport = {
  themeColor: "#f8f4ee",
  colorScheme: "light"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: resume.name,
    description: resume.positioning,
    email: `mailto:${resume.email}`,
    url: resume.links.portfolio,
    sameAs: [resume.links.linkedin, resume.links.github, resume.links.orcid],
    jobTitle: resume.headline,
    knowsAbout: ["Technical Program Management", "Product Management", "Customer Discovery", "Partner Enablement", "AI Agent Security", "Identity and Access Management", "API Security", "Release Readiness"],
    alumniOf: resume.education.map(item => ({ "@type": "CollegeOrUniversity", name: item.school })),
    hasCredential: resume.education.map(item => ({ "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: item.degree, recognizedBy: { "@type": "CollegeOrUniversity", name: item.school } }))
  };

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="Content-Security-Policy" content="default-src 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; img-src 'self' data:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; upgrade-insecure-requests" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body>
        {children}
        <script type="application/ld+json">{JSON.stringify(personJsonLd)}</script>
      </body>
    </html>
  );
}

