import { MapPin, Navigation, Phone, Mail, ExternalLink, Building } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { COMPANY } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function LocationSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-ivory-light border-b border-slate-200" id="location">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visit Our Office"
          title="Hyderabad Office Location"
          subtitle="Centrally located in Begumpet with easy accessibility across the Hyderabad and Secunderabad twin cities."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Address & Office Details (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-5 sm:p-8 lg:p-10 border border-slate-200/80 shadow-luxury flex flex-col justify-between space-y-6">
            <div className="space-y-5 sm:space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-navy text-gold flex items-center justify-center shrink-0 border border-gold/30">
                  <Building className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-playfair text-lg sm:text-xl font-bold text-navy">
                    {COMPANY.name}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-muted font-medium uppercase tracking-wider">
                    {COMPANY.tagline}
                  </p>
                </div>
              </div>

              {/* Physical Address Block */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-ivory border border-slate-200/60 space-y-1.5 text-xs sm:text-sm text-dark-text">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-navy">{COMPANY.address.line1}</p>
                    <p className="text-gold-dark font-semibold text-xs mt-0.5">{COMPANY.address.line2}</p>
                    <p className="text-dark-text/75 mt-0.5">
                      {COMPANY.address.area}, {COMPANY.address.city},
                    </p>
                    <p className="text-dark-text/75">
                      {COMPANY.address.state} – {COMPANY.address.pincode}, {COMPANY.address.country}.
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Contact Links */}
              <div className="space-y-2.5 sm:space-y-3 pt-1 text-xs sm:text-sm">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <a
                    href={COMPANY.phoneTel}
                    className="font-semibold text-navy hover:text-gold-dark transition-colors"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <a
                    href={COMPANY.emailMailto}
                    className="text-dark-text/75 hover:text-navy transition-colors break-all"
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
                    className="text-muted hover:text-gold-dark transition-colors"
                  >
                    {COMPANY.instagram.handle}
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Actions */}
            <div className="pt-4 sm:pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
              <a
                href={COMPANY.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-navy hover:bg-navy-secondary text-white text-xs sm:text-sm font-semibold transition-colors active:scale-95"
              >
                <Navigation className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>Get Driving Directions</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>

              <a
                href={COMPANY.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-ivory hover:bg-slate-200 text-navy text-xs sm:text-sm font-semibold border border-slate-300 transition-colors active:scale-95"
              >
                <span>Schedule Visit</span>
              </a>
            </div>
          </div>

          {/* Google Maps Embed Frame (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200/80 shadow-luxury bg-white flex flex-col">
            <div className="bg-navy px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between text-white border-b border-navy-light/40">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold" aria-hidden="true" />
                <span className="font-playfair font-semibold text-xs sm:text-sm">Begumpet Location Map</span>
              </div>
              <span className="text-[10px] sm:text-[11px] text-ivory/70">Beside RBL Bank</span>
            </div>

            {/* Embedded Google Maps iframe */}
            <div className="relative w-full flex-1 min-h-[280px] xs:min-h-[320px] sm:min-h-[380px] bg-slate-100">
              <iframe
                title="SS Associate Office Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.666993130986!2d78.46062497516584!3d17.443567683453896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90a36994a50d%3A0x7d65b706c64fb9a5!2sBegumpet%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            {/* Quick directions tip */}
            <div className="p-3.5 sm:p-4 bg-ivory text-xs text-muted flex items-center justify-between flex-wrap gap-2">
              <span className="text-[11px] sm:text-xs">Landmark: Beside RBL Bank, Greenlands Road, Begumpet.</span>
              <a
                href={COMPANY.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-dark font-semibold hover:underline inline-flex items-center gap-1 text-[11px] sm:text-xs"
              >
                <span>View Full Map</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
