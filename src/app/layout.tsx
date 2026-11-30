import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactActions } from "@/components/layout/FloatingContactActions";
import { FinancialServiceJsonLd, WebSiteJsonLd } from "@/components/seo/JsonLd";
import { COMPANY } from "@/data/company";

export const viewport: Viewport = {
  themeColor: "#102D32",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ssassociate.in"),
  title: {
    default: "SS Associate | Your Trusted Financial Partner - Begumpet, Hyderabad",
    template: "%s | SS Associate Hyderabad",
  },
  description:
    "SS Associate is a premier financial consultancy in Begumpet, Hyderabad. We provide structured guidance, documentation support, and lender comparison for Home Loans, Personal Loans, Business Loans, Car Loans, Loan Against Property (LAP), and Education Loans.",
  keywords: [
    "SS Associate Hyderabad",
    "SS Associate Begumpet",
    "Loan assistance in Hyderabad",
    "Home loan assistance Hyderabad",
    "Personal loan assistance Hyderabad",
    "Business loan assistance Hyderabad",
    "Car loan assistance Hyderabad",
    "Education loan assistance Hyderabad",
    "Loan against property Hyderabad",
    "Financial services Begumpet",
    "Loan consultant Hyderabad",
  ],
  authors: [{ name: COMPANY.name, url: "https://ssassociate.in" }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "SS Associate | Your Trusted Financial Partner - Begumpet, Hyderabad",
    description:
      "Explore personalised loan assistance for your home, personal, business, vehicle and education requirements with SS Associate in Begumpet, Hyderabad.",
    url: "https://ssassociate.in",
    siteName: COMPANY.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SS Associate - Your Trusted Financial Partner Begumpet Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SS Associate | Your Trusted Financial Partner - Hyderabad",
    description:
      "Comprehensive loan consultancy in Begumpet, Hyderabad for Home, Personal, Business, Vehicle, and Education Loans.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="font-inter antialiased bg-ivory-light text-dark-text min-h-screen flex flex-col">
        {/* Skip to Main Content for Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-navy focus:text-gold focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-gold"
        >
          Skip to main content
        </a>

        {/* Global Structured Data */}
        <FinancialServiceJsonLd />
        <WebSiteJsonLd />

        {/* Top Announcement Bar */}
        <AnnouncementBar />

        {/* Sticky Navbar */}
        <Navbar />

        {/* Main Content Area */}
        <main id="main-content" className="flex-1">
          {children}
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Floating Mobile & Desktop Quick Contact Actions */}
        <FloatingContactActions />
      </body>
    </html>
  );
}
