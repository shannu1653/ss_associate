"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, X, MapPin, Mail } from "lucide-react";
import { COMPANY } from "@/data/company";
import { Logo } from "@/components/ui/Logo";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

const NAV_ROUTES = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Why Choose Us", href: "/why-choose-us" },
  { name: "Home Loan", href: "/home-loan-hyderabad" },
  { name: "Personal Loan", href: "/personal-loan-hyderabad" },
  { name: "Business Loan", href: "/business-loan-hyderabad" },
  { name: "Car Loan", href: "/car-loan-hyderabad" },
  { name: "Education Loan", href: "/education-loan-hyderabad" },
  { name: "Loan Against Property", href: "/loan-against-property-hyderabad" },
  { name: "Contact", href: "/contact" },
];

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const pathname = usePathname();
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isAnimated, setIsAnimated] = useState(false);
  const prevPathnameRef = useRef(pathname);

  // Smooth slide-in and slide-out mounting transition
  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      const timer = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsAnimated(true);
        });
      });
      return () => cancelAnimationFrame(timer);
    } else {
      setIsAnimated(false);
      const timer = setTimeout(() => {
        setIsRendered(false);
      }, 300); // 300ms transition duration
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Automatically close on genuine path changes
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  // Body scroll lock and Escape key listener when sidebar is open
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    if (originalOverflow !== "hidden") {
      document.body.style.overflow = "hidden";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isRendered) return null;

  return (
    <div
      id="mobile-navigation-sidebar"
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Drawer"
    >
      {/* Dark semi-transparent overlay covering the remaining page */}
      <div
        className={`fixed inset-0 bg-navy-900/80 backdrop-blur-sm touch-none transition-opacity duration-300 ease-out ${
          isAnimated ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Left Slide-in Drawer: 80vw width, max 320px, 100dvh height, #102D32 background */}
      <div
        className={`fixed inset-y-0 left-0 w-[80vw] max-w-[320px] h-[100dvh] bg-navy text-white shadow-2xl z-50 flex flex-col justify-between overflow-y-auto border-r border-gold/30 transform transition-transform duration-300 ease-out ${
          isAnimated ? "translate-x-0" : "-translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header: Original SS Associate Logo & Champagne Gold Close (X) Icon */}
        <div className="p-4 sm:p-5 border-b border-gold/30 flex items-center justify-between bg-navy/95 sticky top-0 z-10 backdrop-blur-md">
          <div className="min-w-0 pr-2">
            <Logo variant="dark" showTagline={false} />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-gold hover:text-white hover:bg-navy-secondary border border-gold/40 transition-colors focus-visible:ring-2 focus-visible:ring-gold shrink-0 active:scale-95"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Thin decorative champagne gold divider */}
        <div className="h-[1px] w-full bg-gradient-to-r from-gold/10 via-gold/50 to-gold/10 shrink-0" />

        {/* Navigation Section: Large, Bold Typography with Generous Spacing */}
        <nav
          className="p-4 sm:p-5 space-y-0.5 flex-1 overflow-y-auto"
          aria-label="Mobile Primary Navigation"
        >
          {NAV_ROUTES.map((route) => {
            const isActive = pathname === route.href;
            return (
              <Link
                key={route.href}
                href={route.href}
                prefetch={true}
                onClick={onClose}
                className={`group flex items-center justify-between py-2.5 xs:py-3 px-2 rounded-lg border-b border-navy-light/15 transition-all ${
                  isActive
                    ? "text-gold font-bold bg-navy-secondary/50 border-gold/30"
                    : "text-white font-semibold hover:text-gold hover:bg-navy-secondary/30"
                }`}
              >
                <span className="font-playfair text-[15px] xs:text-base sm:text-lg tracking-wide transition-transform group-hover:translate-x-1">
                  {route.name}
                </span>
                {isActive ? (
                  <span className="w-2 h-2 rounded-full bg-gold shadow-gold-glow shrink-0 ml-2" />
                ) : (
                  <span className="text-gold/40 group-hover:text-gold text-xs transition-colors shrink-0 ml-2">
                    →
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Quick Contact Section */}
        <div className="p-4 sm:p-5 border-t border-gold/30 space-y-3 bg-navy-900/90 shrink-0 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))]">
          {/* Dual Action Buttons */}
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={COMPANY.phoneTel}
              className="min-h-[42px] flex items-center justify-center gap-1.5 py-2 px-2.5 bg-navy-secondary hover:bg-navy-light text-white text-xs font-semibold rounded-lg border border-gold/40 transition-colors shadow-sm active:scale-95"
            >
              <Phone className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>Call</span>
            </a>
            <a
              href={COMPANY.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] flex items-center justify-center gap-1.5 py-2 px-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-[#072B1A] text-xs font-bold rounded-lg transition-colors shadow-sm active:scale-95"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-[#072B1A] text-[#25D366] shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Office Address / Info */}
          <div className="text-[11px] text-ivory/70 space-y-1.5 pt-1 border-t border-navy-light/30">
            <div className="flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
              <span className="leading-snug truncate">Begumpet, Hyderabad</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
              <a href={COMPANY.emailMailto} className="hover:text-gold transition-colors truncate">
                {COMPANY.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
