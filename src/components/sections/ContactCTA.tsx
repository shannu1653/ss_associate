import { Phone, MessageCircle, Clock, MapPin } from "lucide-react";
import { COMPANY } from "@/data/company";

interface ContactCTAProps {
  headline?: string;
  supportingText?: string;
}

export function ContactCTA({
  headline = "Let's Discuss Your Financial Requirements.",
  supportingText = "Speak directly with our loan advisory specialists in Begumpet, Hyderabad. We provide objective guidance on interest rates, documentation checklists, and multi-lender comparison.",
}: ContactCTAProps) {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy text-white relative overflow-hidden" id="contact-cta">
      {/* Background Accent */}
      <div
        className="absolute inset-0 opacity-10 bg-[radial-gradient(#C6A15B_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-20 w-64 sm:w-80 h-64 sm:h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-secondary border border-gold/40 text-[10px] xs:text-xs font-semibold uppercase tracking-widest text-gold-light">
          Direct Client Communication
        </div>

        <h2 className="font-playfair text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight max-w-3xl mx-auto">
          {headline}
        </h2>

        <p className="text-xs xs:text-sm sm:text-base lg:text-lg text-ivory/80 max-w-2xl mx-auto leading-relaxed">
          {supportingText}
        </p>

        {/* Buttons (full width on small mobile, auto on desktop) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-1 sm:pt-2">
          <a
            href={COMPANY.phoneTel}
            className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-gold hover:bg-gold-light text-navy font-bold text-sm sm:text-base shadow-gold-glow hover:shadow-lg transition-all duration-200 active:scale-95"
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-navy" aria-hidden="true" />
            <span>Call Now ({COMPANY.phoneDisplay})</span>
          </a>

          <a
            href={COMPANY.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-[#072B1A] font-bold text-sm sm:text-base shadow-md transition-all duration-200 active:scale-95"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-[#072B1A] text-[#25D366]" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* Operational info bar */}
        <div className="pt-4 sm:pt-6 border-t border-navy-light/40 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-[11px] sm:text-xs text-ivory/70">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold shrink-0" aria-hidden="true" />
            <span>{COMPANY.officeHours}</span>
          </div>
          <span className="hidden sm:inline text-navy-light">•</span>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold shrink-0" aria-hidden="true" />
            <span>Begumpet, Hyderabad (Beside RBL Bank)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
