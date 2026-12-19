import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Caveat, Plus_Jakarta_Sans } from "next/font/google";
import { getDictionary } from "@/content";
import { SITE_URL, buildJsonLd, serializeJsonLd } from "@/lib/seo";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CookieTrigger } from "@/components/layout/CookieTrigger";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Handwritten face: only for team names and press annotations (DESIGN-SCHEMA.md 1).
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  preload: false,
});

const dict = getDictionary("pl");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: dict.meta.title, template: `%s | ${dict.meta.siteName}` },
  description: dict.meta.description,
  applicationName: dict.meta.siteName,
  openGraph: {
    type: "website",
    url: "/",
    siteName: dict.meta.siteName,
    locale: dict.seo.locale,
    title: dict.meta.title,
    description: dict.meta.description,
  },
  twitter: { card: "summary_large_image", title: dict.meta.title, description: dict.meta.description },
  robots: { index: true, follow: true },
};

const jsonLd = serializeJsonLd(buildJsonLd());

export const viewport: Viewport = {
  themeColor: "#050508",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pl" data-scroll-behavior="smooth" className={`${jakarta.variable} ${caveat.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        <a
          href="#main"
          className="sr-only z-[60] rounded-xl bg-accent-gradient px-4 py-2 text-sm font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {dict.common.skipToContent}
        </a>
        <SiteHeader nav={dict.nav} siteName={dict.meta.siteName} />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter footer={dict.footer} nav={dict.nav} siteName={dict.meta.siteName} />
        <CookieTrigger cookies={dict.cookies} />
        <RevealObserver />
      </body>
    </html>
  );
}
