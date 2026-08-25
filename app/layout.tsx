import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SeoSchema } from "@/components/seo-schema";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const SITE_NAME = "Takers Daily";
const SITE_URL = "https://takersdaily.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  title: {
    default: "Takers Daily | Premium Quality Matcha & Specialty Cold Brew",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "We let the drinks do the talking. Artisanal ceremonial matcha, cold brew, and signature salted foam clouds in Loboc Lower, Oroquieta City. Open daily 'til 9 PM.",
  applicationName: SITE_NAME,
  keywords: [
    "matcha",
    "matcha latte",
    "cold brew",
    "ube matcha",
    "salted foam",
    "coffee shop",
    "matcha shop",
    "Takers Daily",
  ],
  authors: [{ name: SITE_NAME }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Takers Daily | Premium Quality Matcha & Specialty Cold Brew",
    description:
      "Artisanal ceremonial matcha, cold brew, and signature salted foam clouds in Loboc Lower, Oroquieta City. Open daily 'til 9 PM.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Takers Daily | Premium Quality Matcha & Specialty Cold Brew",
    description:
      "Artisanal ceremonial matcha, cold brew, and salted foam clouds. Open daily 'til 9 PM.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#143823",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SeoSchema />
        {children}
      </body>
    </html>
  );
}