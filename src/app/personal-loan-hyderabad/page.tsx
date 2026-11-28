import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "@/data/services";
import { ServicePageTemplate } from "@/components/templates/ServicePageTemplate";

const service = SERVICES.find((s) => s.slug === "personal-loan-hyderabad");

export const metadata: Metadata = {
  title: "Personal Loan Guidance",
  description:
    "Unsecured personal loan advisory in Hyderabad for medical, travel, wedding, or debt consolidation. Professional documentation and lender comparison with SS Associate Begumpet.",
  keywords: [
    "Personal loan assistance Hyderabad",
    "Personal loan Begumpet",
    "Instant personal loan Hyderabad",
    "Salaried personal loan consultant",
    "SS Associate personal loan",
  ],
  alternates: {
    canonical: "/personal-loan-hyderabad",
  },
  openGraph: {
    title: "Personal Loan Guidance in Hyderabad | SS Associate",
    description:
      "Unsecured personal loan consultation and lender comparison in Hyderabad with SS Associate.",
    url: "https://ssassociate.in/personal-loan-hyderabad",
    type: "website",
  },
};

export default function PersonalLoanPage() {
  if (!service) notFound();
  return <ServicePageTemplate service={service} />;
}
