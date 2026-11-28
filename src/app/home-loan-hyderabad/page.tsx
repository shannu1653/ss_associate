import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "@/data/services";
import { ServicePageTemplate } from "@/components/templates/ServicePageTemplate";

const service = SERVICES.find((s) => s.slug === "home-loan-hyderabad");

export const metadata: Metadata = {
  title: "Home Loan Assistance",
  description:
    "Expert home loan assistance in Hyderabad. SS Associate helps you compare banks, understand eligibility, verify property documents, and navigate housing finance across Telangana.",
  keywords: [
    "Home loan assistance Hyderabad",
    "Home loan Begumpet",
    "Housing loan consultant Hyderabad",
    "Plot loan Hyderabad",
    "SS Associate home loans",
    "Hyderabad apartment home loan",
  ],
  alternates: {
    canonical: "/home-loan-hyderabad",
  },
  openGraph: {
    title: "Home Loan Assistance in Hyderabad | SS Associate",
    description:
      "Structured home loan guidance and lender comparison in Hyderabad and Telangana with SS Associate.",
    url: "https://ssassociate.in/home-loan-hyderabad",
    type: "website",
  },
};

export default function HomeLoanPage() {
  if (!service) notFound();
  return <ServicePageTemplate service={service} />;
}
