import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "@/data/services";
import { ServicePageTemplate } from "@/components/templates/ServicePageTemplate";

const service = SERVICES.find((s) => s.slug === "car-loan-hyderabad");

export const metadata: Metadata = {
  title: "Car Loan Guidance",
  description:
    "New and pre-owned car loan advisory in Hyderabad. SS Associate assists with on-road pricing, interest comparison, RTA hypothecation, and auto financier liaison.",
  keywords: [
    "Car loan assistance Hyderabad",
    "Car loan Begumpet",
    "Used car loan Hyderabad",
    "Vehicle finance consultant Hyderabad",
    "Luxury car loan Hyderabad",
    "SS Associate car loan",
  ],
  alternates: {
    canonical: "/car-loan-hyderabad",
  },
  openGraph: {
    title: "Car Loan Guidance in Hyderabad | SS Associate",
    description:
      "New and pre-owned car loan advisory and auto financier comparison in Hyderabad with SS Associate.",
    url: "https://ssassociate.in/car-loan-hyderabad",
    type: "website",
  },
};

export default function CarLoanPage() {
  if (!service) notFound();
  return <ServicePageTemplate service={service} />;
}
