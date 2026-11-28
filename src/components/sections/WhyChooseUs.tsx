import { FileCheck2, Compass, MapPin, Scale } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const benefits = [
  {
    icon: Compass,
    title: "Objective Multi-Bank Evaluation",
    description: "We help you compare distinct loan products across scheduled commercial banks and housing finance corporations without institutional bias.",
  },
  {
    icon: FileCheck2,
    title: "Complete Documentation Pre-Vetting",
    description: "Detailed verification of salary statements, ITRs, GST filings, and property title records to satisfy institutional underwriting standards.",
  },
  {
    icon: Scale,
    title: "Transparent Benchmark & Policy Guidance",
    description: "Clear explanations of interest benchmark types (EBLR/MCLR), processing charges, prepayment rules, and bank evaluation criteria before submission.",
  },
  {
    icon: MapPin,
    title: "Accessible Begumpet Office Presence",
    description: "A physical, private office located beside RBL Bank in Begumpet, Hyderabad for direct, in-person consultations and file discussions.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-navy text-white relative overflow-hidden" id="why-choose-us">
      {/* Subtle Pattern */}
      <div
        className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A15D_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Commitment"
          title="Why Choose SS Associate"
          subtitle="Genuine, transparent, and structured financial facilitation grounded in diligence and thorough documentation."
          theme="dark"
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group p-5 sm:p-7 rounded-2xl bg-navy-secondary/70 border border-navy-light/40 hover:border-gold/50 hover:bg-navy-secondary transition-all duration-300 flex flex-col justify-between space-y-4 shadow-luxury"
              >
                <div className="space-y-3 sm:space-y-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-navy/90 border border-gold/40 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-colors duration-300">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-playfair text-base sm:text-lg font-bold text-white group-hover:text-gold-light transition-colors leading-snug">
                    {benefit.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                <div className="pt-2">
                  <div className="w-8 h-0.5 bg-gold/40 group-hover:w-16 group-hover:bg-gold transition-all duration-300" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
