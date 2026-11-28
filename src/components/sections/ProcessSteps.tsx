import { PhoneCall, MessageSquareText, Layers, FileSpreadsheet, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Contact Our Team",
    description: "Initiate contact via direct phone call, WhatsApp, email, or schedule an in-person visit at our Begumpet office.",
    icon: PhoneCall,
  },
  {
    number: "02",
    title: "Discuss Your Requirements",
    description: "Share your specific financing objective, required loan quantum, preferred repayment tenure, and current financial profile.",
    icon: MessageSquareText,
  },
  {
    number: "03",
    title: "Explore Suitable Options",
    description: "Evaluate viable lending products across scheduled banks and NBFCs matching your eligibility criteria.",
    icon: Layers,
  },
  {
    number: "04",
    title: "Receive Documentation Guidance",
    description: "Obtain a clear, customized checklist for KYC, income statements, ITRs, and property or collateral records.",
    icon: FileSpreadsheet,
  },
  {
    number: "05",
    title: "Proceed with Relevant Lender",
    description: "Submit a well-structured application file directly to the chosen institution for formal appraisal and sanction.",
    icon: Send,
  },
];

export function ProcessSteps() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-white border-b border-slate-100" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Engagement Model"
          title="How It Works"
          subtitle="A five-step structured process designed to eliminate confusion and streamline your loan evaluation journey."
        />

        {/* Steps Grid (1 col on mobile, 2 on tablet, 5 on desktop) */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative flex flex-col items-center text-center p-5 sm:p-6 rounded-2xl bg-ivory border border-slate-200/80 shadow-sm hover:shadow-md hover:border-gold/50 transition-all duration-300 group"
              >
                {/* Step Number Badge */}
                <div className="absolute -top-3 px-2.5 sm:px-3 py-0.5 rounded-full bg-navy text-gold text-[10px] sm:text-xs font-bold tracking-widest border border-gold/40">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-navy group-hover:bg-navy group-hover:text-gold transition-colors duration-300 mt-1 sm:mt-2 mb-3 sm:mb-5">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </div>

                {/* Title & Description */}
                <h3 className="font-playfair text-sm sm:text-base font-bold text-navy mb-1.5 sm:mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Responsible Notice */}
        <div className="mt-10 sm:mt-12 p-3.5 sm:p-4 rounded-xl bg-ivory border border-gold/30 text-center max-w-3xl mx-auto text-xs text-muted leading-relaxed">
          <p>
            <strong className="text-navy font-semibold">Important Transparency Note:</strong> SS Associate provides advisory and documentation support. Loan approvals, sanction terms, interest rates, and disbursement timelines are strictly determined by the lending banks and NBFCs following their statutory credit appraisal procedures.
          </p>
        </div>
      </div>
    </section>
  );
}
