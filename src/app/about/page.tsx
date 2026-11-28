import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, FileCheck, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { LocationSection } from "@/components/sections/LocationSection";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { SITE_IMAGES } from "@/config/site-images";

export const metadata: Metadata = {
  title: "About Our Firm",
  description:
    "Learn about SS Associate, a trusted financial consultancy in Hyderabad offering transparent, structured guidance for retail, commercial, vehicle, and education loans.",
  keywords: [
    "About SS Associate",
    "SS Associate Begumpet",
    "Financial consultancy Hyderabad",
    "Loan advisors Hyderabad",
    "Trusted financial partner Hyderabad",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Our Firm | SS Associate Hyderabad",
    description:
      "Learn about SS Associate, a trusted financial consultancy in Begumpet, Hyderabad offering transparent, structured loan guidance.",
    url: "https://ssassociate.in/about",
    siteName: "SS ASSOCIATE",
    locale: "en_IN",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Company Overview"
        title="About SS Associate"
        description="A client-centric financial facilitation firm based in Begumpet, Hyderabad, dedicated to transparency, ethical counsel, and structured loan documentation."
        breadcrumbs={[{ label: "About SS Associate" }]}
      />

      {/* Main Narrative Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2">
                <span className="w-5 sm:w-6 h-[1.5px] bg-gold" aria-hidden="true" />
                <span className="text-[10px] xs:text-xs font-semibold tracking-[0.2em] uppercase text-gold">
                  Who We Are
                </span>
              </div>

              <h2 className="font-playfair text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-bold text-navy leading-tight">
                Empowering Informed Financial Decisions Across Hyderabad
              </h2>

              <div className="space-y-3.5 sm:space-y-4 text-xs xs:text-sm sm:text-base text-muted leading-relaxed">
                <p>
                  <strong>SS Associate</strong> was founded with a singular commitment: to provide prospective borrowers across Hyderabad and Telangana with dependable, transparent, and structured financial facilitation.
                </p>
                <p>
                  Securing credit—whether for buying a family residence, launching an enterprise, funding higher education, or securing liquidity against existing real estate—involves multiple institutional lenders, varying interest benchmarks (EBLR/MCLR), intricate documentation checklists, and rigorous underwriting scrutiny.
                </p>
                <p>
                  Our role is to act as your knowledgeable guide. Operating from our office beside RBL Bank in Begumpet, we evaluate your financial profile, explain lender expectations, organize your submission file, and coordinate with scheduled commercial banks and regulated NBFCs to ensure your application is presented accurately.
                </p>
              </div>

              {/* Guiding Principles */}
              <div className="pt-2 sm:pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div className="p-4 sm:p-5 rounded-xl bg-ivory border border-slate-200/80">
                  <h3 className="font-playfair font-bold text-navy text-sm sm:text-base flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <span>Uncompromising Integrity</span>
                  </h3>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    We present clear facts regarding fees, loan-to-value limits, and lender criteria without misleading assurances or hidden clauses.
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-xl bg-ivory border border-slate-200/80">
                  <h3 className="font-playfair font-bold text-navy text-sm sm:text-base flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <span>Precise File Preparation</span>
                  </h3>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    We meticulously organize applicant KYC, income files, banking statements, and legal records to preempt delays.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image Composition (5 cols) */}
            <div className="lg:col-span-5 relative mt-2 lg:mt-0">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative h-[260px] xs:h-[320px] sm:h-[420px] lg:h-[480px] w-full rounded-2xl overflow-hidden shadow-luxury-lg bg-navy-secondary border border-gold/30">
                  <Image
                    src={SITE_IMAGES.aboutImage}
                    alt="SS Associate Corporate Office Environment"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-transparent to-transparent" />

                  <div className="absolute bottom-2.5 left-2.5 right-2.5 xs:bottom-3 xs:left-3 xs:right-3 sm:bottom-6 sm:left-6 sm:right-6 p-2.5 xs:p-3 sm:p-4 rounded-xl bg-navy/95 backdrop-blur-md border border-gold/40 text-left text-white">
                    <p className="text-[9px] xs:text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gold">
                      SS ASSOCIATE
                    </p>
                    <p className="font-playfair text-xs sm:text-base font-bold mt-0.5 truncate">
                      {COMPANY.tagline}
                    </p>
                    <p className="text-[9px] xs:text-[10px] sm:text-xs text-ivory/70 mt-0.5 truncate">
                      Greenlands Apartment, Flat No. 304, Begumpet, Hyderabad
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Portfolio Overview */}
      <section className="py-12 sm:py-16 lg:py-24 bg-ivory-light border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <span className="text-[10px] xs:text-xs font-semibold tracking-[0.2em] uppercase text-gold">
              Scope of Advisory
            </span>
            <h2 className="font-playfair text-xl xs:text-2xl sm:text-3xl font-bold text-navy mt-1">
              Comprehensive Financial Coverage
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-2">
              Assisting salaried professionals, self-employed individuals, and business entities across Hyderabad.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SERVICES.map((s) => (
              <div
                key={s.slug}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-gold/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-playfair text-base sm:text-lg font-bold text-navy">
                    {s.shortTitle}
                  </h3>
                  <p className="text-xs text-muted mt-1.5 sm:mt-2 leading-relaxed">
                    {s.shortDescription}
                  </p>
                </div>
                <div className="pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-slate-100">
                  <Link
                    href={s.route}
                    className="text-xs font-semibold text-gold-dark hover:underline inline-flex items-center gap-1"
                  >
                    <span>Read Full Service Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regulatory Transparency Callout */}
      <section className="py-10 sm:py-12 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-muted space-y-2">
          <p className="font-bold text-navy uppercase tracking-wider">
            Ethical Governance & Disclaimer
          </p>
          <p className="leading-relaxed">
            {COMPANY.legalEntityNote}
          </p>
        </div>
      </section>

      {/* Contact CTA */}
      <ContactCTA />

      {/* Location Section */}
      <LocationSection />
    </>
  );
}
