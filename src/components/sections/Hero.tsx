import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, ShieldCheck, MapPin } from "lucide-react";
import { COMPANY } from "@/data/company";
import { SITE_IMAGES } from "@/config/site-images";

export function Hero() {
  return (
    <section className="relative bg-navy text-white overflow-hidden pt-8 xs:pt-10 sm:pt-14 lg:pt-20 pb-12 xs:pb-14 sm:pb-18 lg:pb-28">
      {/* Static Premium Architectural Background Image with Deep Petrol Teal Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <Image
          src={SITE_IMAGES.heroBackground}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy/90 to-navy-900/90" />
        <div
          className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A15D_1px,transparent_1px)] [background-size:28px_28px]"
          aria-hidden="true"
        />
      </div>

      {/* Champagne Gold Ambient Lighting Glow */}
      <div
        className="absolute -top-24 right-6 sm:right-10 w-72 sm:w-96 h-72 sm:h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Column: Headlines & CTA (7 cols) */}
          <div className="lg:col-span-7 space-y-5 xs:space-y-6 sm:space-y-8 text-left animate-fade-in-up">
            {/* Top Local Eyebrow */}
            <div className="inline-flex items-center gap-1.5 xs:gap-2 px-3 py-1 xs:px-3.5 xs:py-1.5 rounded-full bg-navy-secondary/90 border border-gold/40 text-[11px] xs:text-xs text-gold-light max-w-full">
              <MapPin className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
              <span className="font-medium tracking-wide">
                Begumpet, Hyderabad • Independent Advisory
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2.5 xs:space-y-3">
              <h1 className="font-playfair text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.2]">
                Your Financial Goals. <br className="hidden xs:inline" />
                <span className="text-transparent bg-clip-text bg-gold-gradient">
                  Our Commitment.
                </span>
              </h1>
              <p className="text-sm xs:text-base sm:text-lg lg:text-xl text-ivory/85 max-w-xl font-normal leading-relaxed pt-0.5">
                Explore personalised loan assistance for your home, personal, business, vehicle and education requirements with SS Associate.
              </p>
            </div>

            {/* Action Buttons (Full width on small mobile, auto on tablet/desktop) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1 sm:pt-2">
              <Link
                href="/services"
                prefetch={true}
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-gold hover:bg-gold-light text-navy font-bold text-sm shadow-gold-glow hover:shadow-lg transition-all duration-200 focus-visible:ring-2 focus-visible:ring-gold active:scale-95"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                prefetch={true}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-navy-secondary hover:bg-navy-light text-white font-semibold text-sm border border-gold/40 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-gold active:scale-95"
              >
                <Phone className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>Contact Advisory Team</span>
              </Link>
            </div>

            {/* Direct Consultation Line */}
            <div className="pt-1 text-xs text-ivory/85 flex items-center gap-2 flex-wrap">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
              <span>Direct Loan Advisory Assistance:</span>
              <a
                href={COMPANY.phoneTel}
                className="text-gold font-semibold hover:underline"
              >
                {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Column: Premium Architectural Photograph (5 cols) */}
          <div className="lg:col-span-5 relative animate-fade-in mt-2 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative gold frame - hidden on mobile to avoid overflow */}
              <div className="hidden sm:block absolute -inset-3 rounded-3xl border border-gold/25 -rotate-1 pointer-events-none" />

              {/* Main Image Container */}
              <div className="relative h-60 xs:h-72 sm:h-80 lg:h-[460px] w-full rounded-2xl overflow-hidden shadow-2xl bg-navy-secondary border border-gold/40">
                <Image
                  src={SITE_IMAGES.heroImage}
                  alt="Modern luxury architecture representing SS Associate financial consultancy in Hyderabad"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/30 to-transparent" />

                {/* Floating badge inside image */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 xs:bottom-3 xs:left-3 xs:right-3 sm:bottom-6 sm:left-6 sm:right-6 p-2.5 xs:p-3 sm:p-4 rounded-xl bg-navy/95 backdrop-blur-md border border-gold/40 text-left">
                  <div className="flex items-center gap-2.5 xs:gap-3">
                    <div className="w-8 h-8 xs:w-10 xs:h-10 rounded-lg bg-gold/20 border border-gold/60 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4 xs:w-5 xs:h-5 text-gold" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] xs:text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-gold">
                        SS ASSOCIATE
                      </p>
                      <p className="text-xs sm:text-sm font-playfair font-bold text-white truncate">
                        Your Trusted Financial Partner
                      </p>
                      <p className="text-[9px] xs:text-[10px] sm:text-[11px] text-ivory/70 mt-0.5 truncate">
                        Beside RBL Bank, Begumpet, Hyderabad
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
