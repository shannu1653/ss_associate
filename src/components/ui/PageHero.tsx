import Link from "next/link";
import { ChevronRight, Home, Phone, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  showContactCTA?: boolean;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  showContactCTA = true,
}: PageHeroProps) {
  return (
    <div className="relative bg-navy text-white pt-8 xs:pt-10 sm:pt-14 pb-12 sm:pb-16 lg:pt-16 lg:pb-20 overflow-hidden border-b border-navy-light/30">
      {/* Background Architectural Texture Effect */}
      <div
        className="absolute inset-0 opacity-10 bg-[radial-gradient(#C6A15B_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"
        aria-hidden="true"
      />
      {/* Subtle Glow */}
      <div
        className="absolute -top-32 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6">
          <ol className="flex items-center space-x-1.5 xs:space-x-2 text-xs text-ivory/70 flex-wrap">
            <li>
              <Link
                href="/"
                className="hover:text-gold flex items-center gap-1 transition-colors"
                aria-label="Home"
              >
                <Home className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                <span>Home</span>
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={idx} className="flex items-center space-x-1.5 xs:space-x-2">
                <ChevronRight className="w-3 h-3 text-ivory/40 shrink-0" aria-hidden="true" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-gold transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gold font-medium truncate max-w-[140px] xs:max-w-xs sm:max-w-md">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {/* Hero Title & Info */}
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          {eyebrow && (
            <div className="inline-flex items-center gap-2">
              <span className="w-5 sm:w-6 h-[1.5px] bg-gold" aria-hidden="true" />
              <span className="text-[10px] xs:text-xs font-semibold tracking-[0.18em] uppercase text-gold">
                {eyebrow}
              </span>
            </div>
          )}

          <h1 className="font-playfair text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            {title}
          </h1>

          <p className="text-xs xs:text-sm sm:text-base text-ivory/85 leading-relaxed max-w-2xl">
            {description}
          </p>

          {showContactCTA && (
            <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
              <a
                href={COMPANY.phoneTel}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-gold-light text-navy font-bold text-xs sm:text-sm shadow transition-colors active:scale-95"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {COMPANY.phoneDisplay}</span>
              </a>
              <a
                href={COMPANY.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-navy-secondary hover:bg-navy-light text-white text-xs sm:text-sm font-semibold border border-gold/40 transition-colors active:scale-95"
              >
                <MessageCircle className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
