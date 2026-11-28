"use client";

import { useState, useEffect } from "react";
import { Phone, ArrowUp } from "lucide-react";
import { COMPANY } from "@/data/company";

export function FloatingContactActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowBackToTop(window.scrollY > 300);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-center gap-2.5"
      role="region"
      aria-label="Quick contact and navigation options"
    >
      {/* Floating Back to Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        className={`flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-navy/95 text-gold border border-gold/40 shadow-luxury-md backdrop-blur-md transition-all duration-300 focus-visible:ring-2 focus-visible:ring-gold hover:bg-gold hover:text-navy hover:scale-105 active:scale-95 ${
          showBackToTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
        aria-label="Scroll back to top"
      >
        <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
      </button>

      {/* Floating Direct Call Button */}
      <div className="relative group">
        <a
          href={COMPANY.phoneTel}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-navy text-gold border border-gold/50 shadow-luxury-lg hover:bg-gold hover:text-navy hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-gold"
          aria-label="Call SS Associate Advisor"
        >
          <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
        </a>
        {/* Desktop Tooltip */}
        <span className="hidden md:group-hover:block absolute right-full top-1/2 -translate-y-1/2 mr-3 px-2.5 py-1 text-xs font-semibold rounded-md bg-navy text-gold border border-gold/40 shadow-md whitespace-nowrap pointer-events-none">
          Call Advisor
        </span>
      </div>

      {/* Floating WhatsApp Direct Consultation Button */}
      <div className="relative group">
        <a
          href={COMPANY.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white shadow-luxury-lg hover:bg-[#1EBE5D] hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#25D366]"
          aria-label="Direct WhatsApp Consultation with SS Associate"
        >
          {/* Authentic WhatsApp Vector Icon */}
          <svg
            className="w-6 h-6 fill-white shrink-0"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </a>
        {/* Desktop Tooltip */}
        <span className="hidden md:group-hover:block absolute right-full top-1/2 -translate-y-1/2 mr-3 px-2.5 py-1 text-xs font-semibold rounded-md bg-[#072B1A] text-white border border-[#25D366]/40 shadow-md whitespace-nowrap pointer-events-none">
          WhatsApp Us
        </span>
      </div>
    </div>
  );
}
