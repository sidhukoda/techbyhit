import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import {
  Plus_Jakarta_Sans,
  Inter,
  Space_Grotesk,
  Instrument_Serif,
} from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { WebMcpProvider } from "@/components/agent/WebMcpProvider";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/jsonld";
import { siteConfig } from "@/config/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "TechbyHIT | Websites, Software & Digital Marketing in India",
    template: "%s",
  },
  description: siteConfig.description,
  icons: {
    icon: [
      { url: "/favicon.ico?v=7", sizes: "48x48" },
      { url: "/brand/logo.png?v=7", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico?v=7",
    apple: "/brand/logo.png?v=7",
  },
  openGraph: {
    images: [
      {
        url: "/brand/logo-lockup-dark.png",
        width: 1600,
        height: 460,
        alt: "TechbyHIT — Websites, Mobile Apps & Digital Growth Partner",
      },
    ],
  },
  ...(gscVerification ? { verification: { google: gscVerification } } : {}),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${plusJakarta.variable} ${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable}`}
    >
      <body className="relative flex min-h-screen flex-col bg-[#ffffff] text-[#0f172a] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[#0b1324] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <WebMcpProvider />

        <Header />

        <main id="main-content" className="relative z-10 flex-1 pt-[74px] sm:pt-[84px]">
          {children}
        </main>

        <Footer />

        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}', { anonymize_ip: true });
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
