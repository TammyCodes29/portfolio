import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import type { Metadata } from "next";
import { profile } from "@/data/content";

const description = `${profile.name} is a full-stack software engineer building responsive web applications, APIs, and real-time products with React, Next.js, TypeScript, and Node.js.`;

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  metadataBase: new URL(profile.siteUrl),
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description,
    url: profile.siteUrl,
    siteName: profile.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/love-portrait.jpeg",
        alt: `Portrait of ${profile.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.role}`,
    description,
    images: ["/love-portrait.jpeg"],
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
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${profile.siteUrl}/#person`,
        name: profile.name,
        url: profile.siteUrl,
        jobTitle: profile.role,
        image: `${profile.siteUrl}/love-portrait.jpeg`,
        email: profile.email,
        sameAs: [profile.github, profile.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": `${profile.siteUrl}/#website`,
        name: `${profile.name} — Portfolio`,
        url: profile.siteUrl,
        description,
        author: { "@id": `${profile.siteUrl}/#person` },
      },
    ],
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
