import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { ConsentAndAnalytics } from "@/components/ConsentAndAnalytics";
import { site } from "@/data/site";
import { consentDefault } from "@/lib/consent-default";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "FeatStacks · Web, Shopify, SaaS & AI development by Ojas Awachat", template: "%s · FeatStacks" },
  description: "Freelance full-stack developer building secure websites, WordPress plugins, Shopify stores, SaaS platforms, AI automation and GDPR-compliant sites. 3+ years, 30,000+ plugin installs.",
  openGraph: { type: "website", siteName: "FeatStacks", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0a0c11" };

const themeInit = `try{var t=localStorage.getItem('theme');if(t==='light')document.documentElement.dataset.theme='light'}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "FeatStacks",
  alternateName: "FeatStacks by Ojas Awachat",
  url: site.url,
  email: site.email,
  areaServed: "Worldwide",
  address: { "@type": "PostalAddress", addressLocality: "Nagpur", addressCountry: "IN" },
  founder: { "@type": "Person", name: site.name, jobTitle: "Full-stack Developer", sameAs: [site.linkedin, site.github] },
  knowsAbout: ["WordPress", "PHP", "React", "Next.js", "Shopify", "AI integration", "GDPR compliance", "CI/CD"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script dangerouslySetInnerHTML={{ __html: consentDefault }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-screen overflow-x-hidden">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-invert focus:px-4 focus:py-2 focus:text-invert-ink">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <ConsentAndAnalytics />
      </body>
    </html>
  );
}
