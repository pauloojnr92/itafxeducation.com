import type { Metadata } from "next";
import { Space_Grotesk, Bitter } from "next/font/google";
import { MetaPixel } from "@/components/MetaPixel";
import { CookieConsent } from "@/components/CookieConsent";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const bitter = Bitter({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ITAfx Education | Learn Financial Market Analysis",
  description:
    "Comprehensive programs covering technical analysis, portfolio risk concepts, and behavioral finance. Study at your own pace. 120+ hours of educational content. Adults only (18+). Not financial advice.",
  metadataBase: new URL("https://itafxeducation.com"),
  openGraph: {
    title: "ITAfx Education — Knowledge Before Action",
    description:
      "In-depth educational programs on market analysis, risk awareness, and decision psychology. No trading signals. No managed funds. No income guarantees. Educational use only.",
    siteName: "ITAfx Education",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ITAfx Education — Knowledge Before Action",
    description:
      "In-depth educational programs on market analysis, risk awareness, and decision psychology. No trading signals. No managed funds. No income guarantees.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${bitter.variable}`}>
      <body>
        {children}
        <MetaPixel />
        <CookieConsent />
      </body>
    </html>
  );
}
