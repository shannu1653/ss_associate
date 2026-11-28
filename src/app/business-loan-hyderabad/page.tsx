import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "@/data/services";
import { ServicePageTemplate } from "@/components/templates/ServicePageTemplate";

const service = SERVICES.find((s) => s.slug === "business-loan-hyderabad");

export const metadata: Metadata = {
  title: "Business Loan Facilitation",
  description:
    "Enterprise debt advisory, working capital, and business loan facilitation for MSMEs, traders, and manufacturers in Hyderabad and Telangana. Consult SS Associate Begumpet.",
  keywords: [
    "Business loan assistance Hyderabad",
    "Business loan Begumpet",
    "MSME loan consultant Hyderabad",
    "Working capital loan Hyderabad",
    "SME debt advisory Hyderabad",
    "SS Associate business loan",
  ],
  alternates: {
    canonical: "/business-loan-hyderabad",
  },
  openGraph: {
    title: "Business Loan Facilitation in Hyderabad | SS Associate",
    description:
      "Enterprise debt advisory, working capital, and business loan facilitation in Hyderabad with SS Associate.",
    url: "https://ssassociate.in/business-loan-hyderabad",
    type: "website",
  },
};

export default function BusinessLoanPage() {
  if (!service) notFound();
  return <ServicePageTemplate service={service} />;
}
