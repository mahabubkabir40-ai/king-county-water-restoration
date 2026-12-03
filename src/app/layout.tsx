import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileCallBar } from "@/components/StickyMobileCallBar";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Water Damage Restoration King County, WA | 24/7 Help",
    template: "%s",
  },
  description:
    "Water in your home? Call (425) 845-0327 24/7 to reach a local water damage restoration company serving King County suburbs: extraction, drying, crawl spaces, sewage.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.brandName,
    locale: "en_US",
    images: [
      {
        url: "/images/logo.png",
        width: 512,
        height: 512,
        alt: "King County Water Restoration logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="font-sans">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F6F7F5] text-[#0D1B22]">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <StickyMobileCallBar />
      </body>
    </html>
  );
}
