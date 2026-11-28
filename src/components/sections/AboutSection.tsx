import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { SITE_IMAGES } from "@/config/site-images";

export function AboutSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-white border-y border-ivory-dark" id="about-overview">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Column: Image Composition (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative h-[260px] xs:h-[320px] sm:h-[400px] lg:h-[460px] w-full rounded-2xl overflow-hidden shadow-luxury-lg bg-navy-secondary border border-gold/30">
                <Image
                  src={SITE_IMAGES.aboutImage}
                  alt="Executive consultation workspace at SS Associate Begumpet Hyderabad"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/25 to-transparent" />

                {/* Overlay Card */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 p-3 sm:p-4 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-md">
                  <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gold mb-0.5 sm:mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold shrink-0" aria-hidden="true" />
                    <span>Independent Advisory</span>
                  </div>
                  <p className="font-playfair text-xs sm:text-base font-bold text-navy">
                    Objective Advisory Grounded in Diligence
                  </p>
                  <p className="text-[11px] sm:text-xs text-dark-text/75 mt-0.5 sm:mt-1 leading-relaxed line-clamp-2 sm:line-clamp-none">
                    Helping borrowers evaluate bank credit guidelines, underwriting criteria, and documentation checklists without ambiguity.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Concise Company Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-left">
            <div className="inline-flex items-center gap-2">
              <span className="w-5 sm:w-6 h-[1.5px] bg-gold-dark" aria-hidden="true" />
              <span className="text-[10px] xs:text-xs font-semibold tracking-[0.2em] uppercase text-gold-dark">
                About SS Associate
              </span>
            </div>

            <h2 className="font-playfair text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-bold text-navy leading-tight">
              A Dedicated Financial Consultancy Committed to Your Objectives
            </h2>

            <div className="space-y-3 sm:space-y-4 text-xs xs:text-sm sm:text-base text-dark-text/80 leading-relaxed">
              <p>
                Headquartered at Greenlands Apartment in Begumpet, Hyderabad, <strong>SS Associate</strong> operates as a client-centric financial facilitation firm. Navigating loan applications across institutional lenders can often be intricate, demanding extensive paperwork, stringent compliance verification, and precise file structuring.
              </p>
              <p>
                We bridge the gap between borrowers and regulated financial institutions. By assessing your employment profile, income consistency, credit health, and borrowing goals, we guide you toward institutions whose lending policies align with your financial situation.
              </p>
              <p className="hidden xs:block">
                Our philosophy is anchored in transparency and diligence. We do not make unrealistic claims or guarantee loan sanctions—instead, we focus on rigorous file preparation, candid advisory, and clear communication at every stage of the process.
              </p>
            </div>

            {/* Read more link */}
            <div className="pt-2">
              <Link
                href="/about"
                prefetch={true}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy hover:text-gold-dark transition-colors"
              >
                <span>Read more about our approach & background</span>
                <ArrowRight className="w-4 h-4 text-gold" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
