import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  FileText,
  UserCheck,
  Building,
  Phone,
  MessageCircle,
  ShieldCheck,
  Home,
  User,
  Briefcase,
  Car,
  Building2,
  GraduationCap
} from "lucide-react";
import { ServiceItem } from "@/data/services";
import { COMPANY } from "@/data/company";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { FAQJsonLd } from "@/components/seo/JsonLd";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  User,
  Briefcase,
  Car,
  Building2,
  GraduationCap,
};

interface ServicePageTemplateProps {
  service: ServiceItem;
}

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const IconComponent = iconMap[service.iconName] || Briefcase;

  const isLap = service.slug === "loan-against-property-hyderabad";

  return (
    <>
      <FAQJsonLd faqs={service.faqs} />

      {/* 1. Page Hero */}
      <PageHero
        eyebrow="Financial Facilitation • Hyderabad"
        title={service.title}
        description={service.tagline}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
      />

      {/* 2. Overview & Highlight Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
            {/* Left Column: Narrative (7 cols) */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2">
                <span className="w-5 sm:w-6 h-[1.5px] bg-gold" aria-hidden="true" />
                <span className="text-[10px] xs:text-xs font-semibold tracking-[0.2em] uppercase text-gold">
                  Service Overview
                </span>
              </div>

              <h2 className="font-playfair text-xl xs:text-2xl sm:text-3xl font-bold text-navy leading-tight">
                {service.shortTitle} Guidance in Begumpet & Across Hyderabad
              </h2>

              <div className="space-y-3.5 sm:space-y-4 text-xs xs:text-sm sm:text-base text-dark-text/80 leading-relaxed">
                {service.overview.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Regulatory Notice Banner */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-ivory border-l-4 border-gold text-xs text-dark-text/75 space-y-1">
                <p className="font-bold text-navy flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0" aria-hidden="true" />
                  <span>Important Lender Policy Notice:</span>
                </p>
                <p className="leading-relaxed">
                  Eligibility criteria, applicable interest rates (fixed/floating), processing fees, and final loan sanctions are at the sole discretion of the respective lending banks and NBFCs. SS Associate provides professional advisory and file coordination services.
                </p>
              </div>

              {/* Direct Consultation Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                <a
                  href={COMPANY.phoneTel}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-navy hover:bg-navy-secondary text-white text-xs sm:text-sm font-semibold transition-colors active:scale-95"
                >
                  <Phone className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>Call {COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href={COMPANY.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-[#072B1A] text-xs sm:text-sm font-bold transition-colors active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 fill-[#072B1A] text-[#25D366]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Column: Hero Image Card (5 cols) */}
            <div className="lg:col-span-5 relative mt-2 lg:mt-0">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  id="service-hero-image"
                  className={`relative w-full rounded-2xl overflow-hidden shadow-luxury-lg bg-navy-secondary border border-gold/30 ${
                    isLap
                      ? "h-[260px] xs:h-[300px] sm:h-[380px] lg:h-[460px]"
                      : "h-[240px] xs:h-[280px] sm:h-[380px] lg:h-[460px]"
                  }`}
                >
                  <Image
                    src={service.heroImage}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover object-center"
                  />
                  <div
                    className={`absolute inset-0 ${
                      isLap
                        ? "bg-gradient-to-t from-navy-900/20 via-transparent to-transparent pointer-events-none"
                        : "bg-gradient-to-t from-navy-900/90 via-transparent to-transparent"
                    }`}
                  />

                  {/* Badge: For LAP, placed at top to keep golden wave banner and entrance unblocked; default at bottom */}
                  <div
                    className={`absolute p-2.5 xs:p-3 sm:p-4 rounded-xl bg-navy/90 backdrop-blur-md border border-gold/40 text-left ${
                      isLap
                        ? "top-2.5 left-2.5 xs:top-3 xs:left-3 sm:top-4 sm:left-4 max-w-[85%]"
                        : "bottom-2.5 left-2.5 right-2.5 xs:bottom-3 xs:left-3 xs:right-3 sm:bottom-6 sm:left-6 sm:right-6"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div className="w-8 h-8 xs:w-10 xs:h-10 rounded-lg bg-gold/20 flex items-center justify-center text-gold shrink-0">
                        <IconComponent className="w-4 h-4 xs:w-5 xs:h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[9px] xs:text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-gold">
                          SS Associate Hyderabad
                        </p>
                        <p className="text-xs sm:text-sm font-playfair font-bold text-white truncate">
                          {service.shortTitle} Advisory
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

      {/* 3. Benefits & Considerations */}
      <section className="py-12 sm:py-16 lg:py-24 bg-ivory-light border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Key Parameters"
            title="Benefits & Important Considerations"
            subtitle="Understand what makes this financing structure advantageous and what regulatory aspects require careful review."
          />

          <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {/* Benefits Card */}
            <div className="p-5 sm:p-8 rounded-2xl bg-white border border-slate-200/80 shadow-luxury space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3 sm:pb-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-playfair text-lg sm:text-xl font-bold text-navy">
                  Key Benefits & Highlights
                </h3>
              </div>
              <ul className="space-y-3 sm:space-y-3.5 text-xs xs:text-sm text-dark-text">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 sm:gap-3">
                    <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gold/20 text-gold-dark flex items-center justify-center text-[10px] sm:text-xs font-bold shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Considerations Card */}
            <div className="p-5 sm:p-8 rounded-2xl bg-white border border-slate-200/80 shadow-luxury space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3 sm:pb-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <AlertCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-playfair text-lg sm:text-xl font-bold text-navy">
                  Prudent Considerations
                </h3>
              </div>
              <ul className="space-y-3 sm:space-y-3.5 text-xs xs:text-sm text-dark-text">
                {service.considerations.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 sm:gap-3">
                    <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-[10px] sm:text-xs font-bold shrink-0 mt-0.5">
                      !
                    </span>
                    <span className="leading-relaxed text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. General Eligibility Information */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Underwriting Norms"
            title="General Eligibility Guidelines"
            subtitle="Standard institutional benchmark criteria for salaried applicants and self-employed professionals."
          />

          <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Salaried Profile */}
            <div className="p-5 sm:p-8 rounded-2xl bg-ivory border border-slate-200/80 shadow-sm space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <UserCheck className="w-5 h-5 sm:w-6 sm:h-6 text-navy" aria-hidden="true" />
                <div>
                  <h3 className="font-playfair text-base sm:text-lg font-bold text-navy">
                    Salaried Applicants
                  </h3>
                  <p className="text-[11px] sm:text-xs text-muted">Corporate, MNC & Government Employees</p>
                </div>
              </div>
              <ul className="space-y-2.5 sm:space-y-3 text-xs xs:text-sm text-dark-text pt-1">
                {service.eligibility.salaried.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-gold font-bold">•</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Self-Employed Profile */}
            <div className="p-5 sm:p-8 rounded-2xl bg-ivory border border-slate-200/80 shadow-sm space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <Building className="w-5 h-5 sm:w-6 sm:h-6 text-navy" aria-hidden="true" />
                <div>
                  <h3 className="font-playfair text-base sm:text-lg font-bold text-navy">
                    Self-Employed & Entities
                  </h3>
                  <p className="text-[11px] sm:text-xs text-muted">Proprietors, LLPs, Private Ltd & Professionals</p>
                </div>
              </div>
              <ul className="space-y-2.5 sm:space-y-3 text-xs xs:text-sm text-dark-text pt-1">
                {service.eligibility.selfEmployed.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-gold font-bold">•</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {service.eligibility.generalNotes.length > 0 && (
            <div className="mt-6 sm:mt-8 p-3.5 sm:p-4 rounded-xl bg-ivory-dark border border-slate-300/80 text-xs text-muted text-center max-w-3xl mx-auto leading-relaxed">
              {service.eligibility.generalNotes.join(" ")}
            </div>
          )}
        </div>
      </section>

      {/* 5. Common Document Requirements */}
      <section className="py-12 sm:py-16 lg:py-24 bg-navy text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 bg-[radial-gradient(#C6A15B_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Checklist"
            title="Common Documentation Requirements"
            subtitle="Keep these verified credentials handy to ensure rapid file compilation and smooth credit scrutiny."
            theme="dark"
          />

          <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Salaried Docs */}
            <div className="p-5 sm:p-7 rounded-2xl bg-navy-secondary border border-navy-light/40 space-y-3 sm:space-y-4 shadow-luxury">
              <div className="flex items-center gap-3 border-b border-navy-light/40 pb-3">
                <FileText className="w-5 h-5 text-gold" aria-hidden="true" />
                <h3 className="font-playfair text-base font-bold text-white">
                  Salaried Individual KYC
                </h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-ivory/80">
                {service.documentation.salaried.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-gold">›</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Self-Employed Docs */}
            <div className="p-5 sm:p-7 rounded-2xl bg-navy-secondary border border-navy-light/40 space-y-3 sm:space-y-4 shadow-luxury">
              <div className="flex items-center gap-3 border-b border-navy-light/40 pb-3">
                <FileText className="w-5 h-5 text-gold" aria-hidden="true" />
                <h3 className="font-playfair text-base font-bold text-white">
                  Business & Financials
                </h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-ivory/80">
                {service.documentation.selfEmployed.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-gold">›</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specific/Collateral Docs */}
            <div className="p-5 sm:p-7 rounded-2xl bg-navy-secondary border border-navy-light/40 space-y-3 sm:space-y-4 shadow-luxury">
              <div className="flex items-center gap-3 border-b border-navy-light/40 pb-3">
                <FileText className="w-5 h-5 text-gold" aria-hidden="true" />
                <h3 className="font-playfair text-base font-bold text-white">
                  Collateral / Specific Records
                </h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-ivory/80">
                {service.documentation.propertyOrSpecific.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-gold">›</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Step-by-Step Process */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Workflow"
            title={`Application Steps for ${service.shortTitle}`}
            subtitle="From your initial requirement discussion to institutional disbursement."
          />

          <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
            {service.processSteps.map((step) => (
              <div
                key={step.step}
                className="relative p-5 sm:p-6 rounded-2xl bg-ivory border border-slate-200/80 shadow-sm flex flex-col items-center text-center space-y-2.5 sm:space-y-3"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-navy text-gold font-playfair font-bold text-xs sm:text-sm flex items-center justify-center border border-gold/40">
                  {step.step}
                </div>
                <h3 className="font-playfair text-sm sm:text-base font-bold text-navy leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Relevant FAQs */}
      <FAQAccordion
        items={service.faqs}
        title={`${service.shortTitle} FAQs`}
        subtitle="Common questions regarding eligibility, interest rate structures, and document verification."
        eyebrow="Questions Answered"
      />

      {/* 8. Related Service Links */}
      {service.relatedServices && service.relatedServices.length > 0 && (
        <section className="py-12 sm:py-16 bg-ivory-light border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <span className="text-[10px] xs:text-xs font-semibold tracking-[0.2em] uppercase text-gold">
                Complementary Financing
              </span>
              <h2 className="font-playfair text-xl sm:text-2xl font-bold text-navy mt-1">
                Explore Related Financial Services
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
              {service.relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={rel.route}
                  className="min-h-[48px] p-4 sm:p-5 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-gold/50 transition-all text-center flex flex-col items-center justify-center group active:scale-95"
                >
                  <h3 className="font-playfair text-sm sm:text-base font-bold text-navy group-hover:text-gold-dark transition-colors">
                    {rel.title}
                  </h3>
                  <span className="text-xs text-gold-dark font-semibold mt-1.5 sm:mt-2 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Contact CTA */}
      <section className="py-12 sm:py-16 lg:py-20 bg-navy text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
          <h2 className="font-playfair text-xl xs:text-2xl sm:text-4xl font-bold leading-tight">
            Ready to Discuss Your {service.shortTitle} Requirements?
          </h2>
          <p className="text-xs xs:text-sm sm:text-base text-ivory/80 max-w-2xl mx-auto leading-relaxed">
            Contact our Begumpet office directly for personalized documentation guidance and multi-lender comparison.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <a
              href={COMPANY.phoneTel}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gold hover:bg-gold-light text-navy font-bold text-sm shadow transition-colors active:scale-95"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {COMPANY.phoneDisplay}</span>
            </a>
            <a
              href={COMPANY.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-[#072B1A] font-bold text-sm shadow transition-colors active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-[#072B1A] text-[#25D366]" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
