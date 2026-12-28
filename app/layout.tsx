import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Navya Rawal",
    "UCLA",
    "Electrical Engineering",
    "Computer Science",
    "Embedded Systems",
    "Data Engineering",
    "Artificial Intelligence",
    "Robotics",
    "Entrepreneurship",
    "Portfolio",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    siteName: site.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#eceeef",
};

// Structured data for search engines — helps Google associate the domain
// with the person (knowledge panel, rich results when someone searches
// the name). Facts here should stay in sync with data/site.ts and the
// visible page content.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  image: `${site.url}/images/navya-photo.jpg`,
  jobTitle: "Electrical Engineering & Computer Science Student",
  description: site.description,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "University of California, Los Angeles",
    sameAs: "https://www.ucla.edu",
  },
  alumniOf: {
    "@type": "HighSchool",
    name: "Dougherty Valley High School",
  },
  sameAs: [site.linkedin],
  award: [
    "Girl Scouts Gold Award",
    "President's Volunteer Service Award — Gold",
    "1st Place, Contra Costa County Science & Engineering Fair (CCCSEF)",
    "1st Place, UC Berkeley Bioengineering Competition",
  ],
  knowsAbout: [
    "Data Engineering",
    "Machine Learning",
    "Convolutional Neural Networks",
    "Robotics",
    "Product Development",
    "Entrepreneurship",
    "STEM Education",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Francisco",
    addressRegion: "CA",
    addressCountry: "US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
