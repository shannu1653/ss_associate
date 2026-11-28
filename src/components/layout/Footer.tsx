import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink, ShieldCheck } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-ivory border-t border-navy-light/40" role="contentinfo">
      {/* Top Banner / Trust bar */}
      <div className="border-b border-navy-light/30 py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6">
          <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-navy-secondary border border-gold/40 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-gold" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-playfair text-base sm:text-lg font-bold text-white">
                Professional Financial Consultancy in Begumpet, Hyderabad
              </h3>
              <p className="text-xs text-ivory/70 mt-0.5 max-w-xl">
                Providing transparent guidance, file structuring, and lender liaison for residential, commercial, vehicle, and educational financing.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <a
              href={COMPANY.phoneTel}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy-secondary hover:bg-navy-light text-white text-xs font-semibold border border-gold/40 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <a
              href={COMPANY.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gold hover:bg-gold-light text-navy text-xs font-bold transition-colors"
            >
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Column 1: Brand Info (4 cols) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4 sm:space-y-5">
            <Logo variant="dark" />
            <p className="text-xs sm:text-sm text-ivory/80 leading-relaxed max-w-sm">
              SS Associate is a trusted financial consultancy in Hyderabad. We assist individuals and businesses in identifying compatible institutional lenders, organizing loan applications, and managing documentation requirements.
            </p>
            <div className="pt-1 text-xs text-ivory/60 space-y-1">
              <p className="font-semibold text-ivory/90 uppercase tracking-wider">Office Hours</p>
              <p>{COMPANY.officeHours}</p>
            </div>
          </div>

          {/* Column 2: Financial Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3 sm:space-y-4">
            <h4 className="font-playfair text-sm sm:text-base font-semibold text-white tracking-wide border-b border-navy-light/40 pb-2">
              Financial Services
            </h4>
            <ul className="space-y-1 sm:space-y-1.5 text-xs sm:text-sm text-ivory/80">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={s.route}
                    className="hover:text-gold transition-colors inline-flex items-center gap-1.5 py-1"
                  >
                    <span className="text-gold text-xs">›</span>
                    <span>{s.shortTitle} Hyderabad</span>
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/services"
                  className="text-gold font-medium text-xs hover:underline inline-flex items-center gap-1 py-1"
                >
                  <span>Explore All Services</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3 sm:space-y-4">
            <h4 className="font-playfair text-sm sm:text-base font-semibold text-white tracking-wide border-b border-navy-light/40 pb-2">
              Company
            </h4>
            <ul className="space-y-1 sm:space-y-1.5 text-xs sm:text-sm text-ivory/80">
              <li>
                <Link href="/" className="hover:text-gold transition-colors inline-block py-1">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold transition-colors inline-block py-1">
                  About SS Associate
                </Link>
              </li>
              <li>
                <Link href="/why-choose-us" className="hover:text-gold transition-colors inline-block py-1">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition-colors inline-block py-1">
                  Contact & Location
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-gold transition-colors inline-block py-1">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-gold transition-colors inline-block py-1">
                  Financial Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location (3 cols) */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-3 sm:space-y-4">
            <h4 className="font-playfair text-sm sm:text-base font-semibold text-white tracking-wide border-b border-navy-light/40 pb-2">
              Hyderabad Office
            </h4>
            <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-ivory/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {COMPANY.address.line1},<br />
                  {COMPANY.address.line2},<br />
                  {COMPANY.address.area}, {COMPANY.address.city},<br />
                  {COMPANY.address.state} – {COMPANY.address.pincode}
                </span>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <a href={COMPANY.phoneTel} className="hover:text-gold font-medium transition-colors">
                  {COMPANY.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY.emailMailto}
                  className="hover:text-gold text-xs break-all transition-colors"
                >
                  {COMPANY.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <InstagramIcon className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold text-xs transition-colors"
                >
                  {COMPANY.instagram.handle}
                </a>
              </div>

              <div className="pt-1.5">
                <a
                  href={COMPANY.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-gold hover:text-gold-light underline font-medium"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Regulatory Disclosure & Legal Note */}
        <div className="mt-8 sm:mt-12 pt-5 sm:pt-6 border-t border-navy-light/30 text-[11px] sm:text-xs text-ivory/60 leading-relaxed">
          <p>
            <strong className="text-ivory/80">Statutory Notice & Disclaimer:</strong> {COMPANY.legalEntityNote}
          </p>
        </div>

        {/* Bottom Bar: Copyright & Links */}
        <div className="mt-6 pt-5 sm:pt-6 border-t border-navy-light/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-ivory/60 pb-20 md:pb-0 text-center sm:text-left">
          <p>
            © {currentYear} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
            <Link href="/privacy-policy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/disclaimer" className="hover:text-gold transition-colors">
              Disclaimer
            </Link>
            <Link href="/contact" className="hover:text-gold transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
