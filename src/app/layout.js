import { Caveat, Figtree, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site, services, resume } from "@/data/site";
import Analytics from "@/components/Analytics";
import ThemeProvider from "@/components/home/ThemeProvider";

// One rounded grotesque for headings and text, plus a mono font for the small labels (dates, tags).
const display = Figtree({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const hand = Caveat({ subsets: ["latin"], weight: ["600"], variable: "--font-hand", display: "swap" }); // for the handwritten signature
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-mono", display: "swap" });

const title = `Web Developer in Nairobi, Kenya | ${site.brand}`;

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.brand}` },
  description: site.description,
  keywords: [
    "full-stack engineer Nairobi",
    "full-stack developer Kenya",
    "web developer Kenya",
    "website developer Kenya",
    "website development Kenya",
    "web developer Nairobi",
    "business website developer Kenya",
  ],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: site.url,
    siteName: site.brand,
    title,
    description: site.description,
    // The preview image comes from src/app/opengraph-image.js automatically.
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
};

export const viewport = { themeColor: "#0F1419" };

export default function RootLayout({ children }) {
  // Structured data helps Google understand you are a local full-stack engineer offering services.
  const sameAs = [site.github, site.linkedin].filter((u) => u && !u.includes("your-username"));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#business`,
        name: site.brand,
        url: site.url,
        description: site.description,
        email: site.email,
        telephone: site.phoneRaw,
        image: `${site.url}/opengraph-image`,
        areaServed: [
          { "@type": "City", name: site.city },
          { "@type": "Country", name: site.country },
          "Worldwide",
        ],
        address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "KE" },
        serviceType: ["Website development", "Web application development", "Mobile app development"],
        founder: { "@id": `${site.url}/#person` },
        ...(sameAs.length ? { sameAs } : {}),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Website development services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.text },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        jobTitle: "Full-Stack Engineer",
        url: site.url,
        email: site.email,
        telephone: site.phoneRaw,
        address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "KE" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "KCA University" },
        knowsAbout: resume.skills.flatMap((g) => g.items),
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.brand,
        inLanguage: "en-KE",
        publisher: { "@id": `${site.url}/#business` },
      },
    ],
  };

  return (
    <html lang="en-KE" className={`${display.variable} ${mono.variable} ${hand.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
