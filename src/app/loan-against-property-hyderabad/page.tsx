import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "@/data/services";
import { ServicePageTemplate } from "@/components/templates/ServicePageTemplate";

const service = SERVICES.find((s) => s.slug === "loan-against-property-hyderabad");

export const metadata: Metadata = {
  title: "Loan Against Property (LAP)",
  description:
    "Unlock high-value liquidity with Loan Against Property in Hyderabad. SS Associate assists residential and commercial property owners with mortgage title verification, MODT, and lender comparison.",
  keywords: [
    "Loan against property Hyderabad",
    "Mortgage loan Begumpet",
    "LAP consultant Hyderabad",
    "Commercial property mortgage Hyderabad",
    "Residential property loan Hyderabad",
    "SS Associate loan against property",
  ],
  alternates: {
    canonical: "/loan-against-property-hyderabad",
  },
  openGraph: {
    title: "Loan Against Property (LAP) in Hyderabad | SS Associate",
    description:
      "Structured mortgage financing and title verification assistance in Hyderabad with SS Associate.",
    url: "https://ssassociate.in/loan-against-property-hyderabad",
    type: "website",
  },
};

export default function LoanAgainstPropertyPage() {
  if (!service) notFound();
  return <ServicePageTemplate service={service} />;
}
