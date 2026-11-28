import { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { LocationSection } from "@/components/sections/LocationSection";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "All Financial Services",
  description:
    "Explore our complete range of loan advisory services in Hyderabad: Home Loans, Personal Loans, Business Loans, Car Loans, Loans Against Property, and Education Loans.",
  keywords: [
    "Financial services Hyderabad",
    "Loan services Begumpet",
    "Home loan Hyderabad",
    "Personal loan Hyderabad",
    "Business loan Hyderabad",
    "Car loan Hyderabad",
    "Loan against property Hyderabad",
    "Education loan Hyderabad",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "All Financial Services | SS Associate Hyderabad",
    description:
      "Comprehensive financial facilitation and loan advisory services in Begumpet, Hyderabad.",
    url: "https://ssassociate.in/services",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Solutions"
        title="Comprehensive Financial Services"
        description="Structured, independent loan assistance tailored for individuals, salaried employees, entrepreneurs, and families across Hyderabad."
        breadcrumbs={[{ label: "Services" }]}
      />

      {/* Services Grid Section (1 col on mobile, 2 on tablet, 3 on desktop) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-ivory-light border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {SERVICES.map((service, index) => (
              <ServiceCard
                key={service.slug}
                service={service}
                priority={index < 2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <ProcessSteps />

      {/* Contact CTA */}
      <ContactCTA />

      {/* Location */}
      <LocationSection />
    </>
  );
}
