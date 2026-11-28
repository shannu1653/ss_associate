import { Phone, MapPin, Clock } from "lucide-react";
import { COMPANY } from "@/data/company";

export function AnnouncementBar() {
  return (
    <div className="bg-navy border-b border-navy-light/40 text-ivory text-[11px] sm:text-xs py-1.5 sm:py-2 px-3 sm:px-4 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-2">
        {/* Left: Location & Hours */}
        <div className="flex items-center gap-2 sm:gap-4 text-ivory/80 flex-wrap justify-center sm:justify-start">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold shrink-0" aria-hidden="true" />
            <span>Begumpet, Hyderabad</span>
          </div>
          <span className="hidden md:inline text-navy-light">•</span>
          <div className="hidden md:flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
            <span>Mon – Sat: 10:00 AM – 7:00 PM</span>
          </div>
        </div>

        {/* Right: Direct Call Link */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-ivory/70 hidden xs:inline">Advisory Desk:</span>
          <a
            href={COMPANY.phoneTel}
            className="flex items-center gap-1 font-semibold text-gold hover:text-gold-light transition-colors py-0.5 px-1.5 rounded focus-visible:ring-1 focus-visible:ring-gold"
            aria-label={`Call SS Associate at ${COMPANY.phoneDisplay}`}
          >
            <Phone className="w-3 h-3 text-gold" aria-hidden="true" />
            <span>{COMPANY.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
