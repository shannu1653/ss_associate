import { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { HOME_FAQS } from "@/data/homeFaqs";
import { FAQJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "SS Associate | Your Trusted Financial Partner - Begumpet, Hyderabad",
  description:
    "SS Associate provides structured loan consultation and financial advisory services in Begumpet, Hyderabad. Explore guidance for Home, Personal, Business, Vehicle, and Education Loans.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SS Associate | Your Trusted Financial Partner - Begumpet, Hyderabad",
    description:
      "Structured loan consultation and financial advisory services in Begumpet, Hyderabad for Home, Personal, Business, Vehicle, and Education Loans.",
    url: "https://ssassociate.in",
    siteName: "SS ASSOCIATE",
    locale: "en_IN",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      {/* FAQ Structured Data for Rich Search Snippets */}
      <FAQJsonLd faqs={HOME_FAQS} />

      {/* 1. HERO SECTION */}
      <Hero />

      {/* 2. ABOUT COMPANY INTRODUCTION */}
      <AboutSection />

      {/* 3. SIX CORE FINANCIAL SERVICES */}
      <ServiceGrid />

      {/* 4. WHY CHOOSE SS ASSOCIATE */}
      <WhyChooseUs />

      {/* 5. DIRECT CONTACT CALL-TO-ACTION */}
      <ContactCTA />
    </>
  );
}
