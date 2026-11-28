import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "@/data/services";
import { ServicePageTemplate } from "@/components/templates/ServicePageTemplate";

const service = SERVICES.find((s) => s.slug === "education-loan-hyderabad");

export const metadata: Metadata = {
  title: "Education Loan Advisory",
  description:
    "Study abroad and domestic education loan guidance in Hyderabad. SS Associate assists students and parents with university-tier financing, sanction letters for visa, and lender comparison.",
  keywords: [
    "Education loan assistance Hyderabad",
    "Study abroad loan Hyderabad",
    "Overseas education loan Begumpet",
    "US visa education loan sanction",
    "Student loan consultant Hyderabad",
    "SS Associate education loan",
  ],
  alternates: {
    canonical: "/education-loan-hyderabad",
  },
  openGraph: {
    title: "Education Loan Advisory in Hyderabad | SS Associate",
    description:
      "Academic financing advisory for premier domestic and international universities with SS Associate Hyderabad.",
    url: "https://ssassociate.in/education-loan-hyderabad",
    type: "website",
  },
};

export default function EducationLoanPage() {
  if (!service) notFound();
  return <ServicePageTemplate service={service} />;
}
