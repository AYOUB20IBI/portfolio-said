import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site, contact } from "@/content/site";
import { AppProvider } from "@/components/providers/AppProvider";
import { Preloader } from "@/components/layout/Preloader";
import { Cursor } from "@/components/layout/Cursor";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, infographiste et graphic designer au Maroc`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: ["infographiste", "graphic designer", "Maroc", "identité visuelle", "logo", "packaging", "affiche", "print", "social media"],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: site.url,
    siteName: site.name,
    title: `${site.name}, infographiste et graphic designer`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}, infographiste et graphic designer`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  address: { "@type": "PostalAddress", addressCountry: "MA" },
  url: site.url,
  ...(contact.email && { email: `mailto:${contact.email}` }),
  ...(contact.phone && { telephone: contact.phone.replace(/\s/g, "") }),
  sameAs: [contact.instagram, contact.behance, contact.linkedin].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <a
          href="#contenu"
          className="focus-ring fixed left-4 top-4 z-[200] -translate-y-24 rounded-lg bg-accent px-3 py-2 button-sm text-ink transition-transform duration-300 focus:translate-y-0"
        >
          Aller au contenu
        </a>
        <AppProvider>
          <Preloader />
          <Nav />
          <main id="contenu">{children}</main>
          <Footer />
          <Cursor />
        </AppProvider>
        <div aria-hidden className="grain" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
