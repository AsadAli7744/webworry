import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { Contact } from "@/components/Contact";
import { Dock } from "@/components/Dock";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MetaPixel } from "@/components/MetaPixel";
import { site } from "@/data/site";

const display = localFont({
  src: "../node_modules/@fontsource-variable/red-hat-display/files/red-hat-display-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "300 900",
});

const text = localFont({
  src: "../node_modules/@fontsource-variable/red-hat-text/files/red-hat-text-latin-wght-normal.woff2",
  variable: "--font-text",
  weight: "300 700",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "WebWorry", template: "%s | WebWorry" },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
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
  formatDetection: { telephone: false, email: false, address: false },
  // Lets Google Search Console confirm the site is yours. Set it when you build.
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION },
};

export const viewport: Viewport = { themeColor: "#101c3f" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${text.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* Browser extensions often add attributes to <body> before React loads; this stops the harmless dev warning. */}
      <body suppressHydrationWarning>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">
          {children}
          <Contact />
        </main>
        <Footer />
        <Dock />
        <WhatsAppFloat />
        <MetaPixel />
      </body>
    </html>
  );
}
