import { Metadata } from "next";
import { Compass, FileCheck2, Scale, MapPin, Shield, Clock } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { LocationSection } from "@/components/sections/LocationSection";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "Discover why borrowers across Hyderabad rely on SS Associate for genuine loan advisory, multi-bank evaluation, transparent terms, and structured documentation.",
  keywords: [
    "Why choose SS Associate",
    "Trusted loan advisor Hyderabad",
    "Independent loan consultant Begumpet",
    "Ethical financial services Hyderabad",
  ],
  alternates: {
    canonical: "/why-choose-us",
  },
  openGraph: {
    title: "Why Choose Us | SS Associate Hyderabad",
    description:
      "Discover why borrowers across Hyderabad rely on SS Associate for genuine loan advisory, multi-bank evaluation, and structured documentation.",
    url: "https://ssassociate.in/why-choose-us",
    siteName: "SS ASSOCIATE",
    locale: "en_IN",
    type: "website",
  },
};

const differentiators = [
  {
    title: "Unbiased Institutional Comparisons",
    description: "Unlike captive single-lender agents, we analyze products across multiple scheduled commercial banks and RBI-regulated NBFCs to present objective options matching your financial profile.",
    icon: Compass,
  },
  {
    title: "Rigorous Pre-Submission Scrutiny",
    description: "We review your bank statements, ITRs, salary slips, and title link records thoroughly before institutional submission, reducing rejection risks caused by documentation errors.",
    icon: FileCheck2,
  },
  {
    title: "100% Transparent Fee Disclosures",
    description: "We clarify one-time administrative charges, mortgage registration fees (MODTD), stamp duty, and foreclosure lock-in periods upfront so there are zero surprises.",
    icon: Scale,
  },
  {
    title: "Accessible Physical Office in Begumpet",
    description: "Conveniently situated at Greenlands Apartment beside RBL Bank, providing a professional and private setting for in-person consultations.",
    icon: MapPin,
  },
  {
    title: "Strict Data Confidentiality",
    description: "We treat your sensitive financial records with high discretion, sharing documentation strictly with chosen institutional underwriters upon your explicit consent.",
    icon: Shield,
  },
  {
    title: "Prompt Direct Communication",
    description: "Direct telephonic and WhatsApp access to our advisory team without automated IVR loops or robotic chatbot delays.",
    icon: Clock,
  },
];

export default function WhyChooseUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Value Proposition"
        title="Why Choose SS Associate"
        description="Structured, objective financial guidance grounded in integrity, thorough documentation, and local accessibility in Hyderabad."
        breadcrumbs={[{ label: "Why Choose Us" }]}
      />

      {/* Differentiators In-Depth Grid */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8 sm:mb-12">
            <span className="text-[10px] xs:text-xs font-semibold tracking-[0.2em] uppercase text-gold">
              Core Differentiators
            </span>
            <h2 className="font-playfair text-xl xs:text-2xl sm:text-3xl font-bold text-navy mt-1">
              A Structured Approach to Financial Advisory
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-2 leading-relaxed">
              Applying for loans without proper guidance can lead to multiple hard credit inquiries, delayed sanctions, or unexpected fee structures. Here is how SS Associate supports your goals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {differentiators.map((diff, index) => {
              const Icon = diff.icon;
              return (
                <div
                  key={index}
                  className="p-5 sm:p-7 rounded-2xl bg-ivory border border-slate-200/80 shadow-sm hover:shadow-md hover:border-gold/50 transition-all flex flex-col justify-between space-y-3.5 sm:space-y-4"
                >
                  <div className="space-y-3 sm:space-y-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-navy text-gold flex items-center justify-center shrink-0 border border-gold/30">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-playfair text-base sm:text-lg font-bold text-navy">
                      {diff.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {diff.description}
                    </p>
                  </div>
                  <div className="pt-2">
                    <div className="w-8 h-0.5 bg-gold/50" />
                  </div>
                </div>
              );
            })}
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
