import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileCallBar } from "@/components/StickyMobileCallBar";
import { SITE_CONFIG } from "@/lib/site-config";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Water Damage Restoration King County, WA | 24/7 Help",
    template: "%s",
  },
  description:
    "Water in your home? Call (425) 675-3040 24/7 to reach a local water damage restoration company serving King County suburbs: extraction, drying, crawl spaces, sewage.",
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
    <html
      lang="en"
      className={`${dmSans.variable} ${plusJakarta.variable} font-sans`}
    >
      <body className="min-h-screen flex flex-col bg-[#F6F7F5] text-[#0D1B22]">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <StickyMobileCallBar />
      </body>
    </html>
  );
}
