import { Metadata } from "next";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { PageHero } from "@/components/ui/PageHero";
import { LocationSection } from "@/components/sections/LocationSection";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact & Begumpet Office",
  description:
    "Get in touch with SS Associate in Begumpet, Hyderabad. Call +91 99661 76595, WhatsApp us, or visit our office at Greenlands Apartment beside RBL Bank.",
  keywords: [
    "Contact SS Associate",
    "SS Associate phone number",
    "SS Associate Hyderabad office address",
    "Loan consultancy Begumpet contact",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact SS Associate | Begumpet Office, Hyderabad",
    description:
      "Direct telephonic, WhatsApp, email, and in-person consultation with SS Associate in Begumpet, Hyderabad.",
    url: "https://ssassociate.in/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Connect Directly"
        title="Contact SS Associate"
        description="Reach our financial consultancy team directly via phone, WhatsApp, email, or visit our office in Begumpet, Hyderabad."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      {/* Direct Contact Cards Grid */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <span className="text-[10px] xs:text-xs font-semibold tracking-[0.2em] uppercase text-gold">
              Quick Communications
            </span>
            <h2 className="font-playfair text-xl xs:text-2xl sm:text-3xl font-bold text-navy mt-1">
              Direct Access to Our Advisory Team
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-2">
              Choose your preferred channel for instant connectivity without waiting in call queues.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {/* 1. Phone Dialing */}
            <div className="p-5 sm:p-7 rounded-2xl bg-ivory border border-slate-200/80 shadow-sm hover:shadow-md hover:border-gold/50 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2.5 sm:space-y-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-navy text-gold flex items-center justify-center border border-gold/30">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </div>
                <h3 className="font-playfair text-base sm:text-lg font-bold text-navy">
                  Phone Call
                </h3>
                <p className="text-xs text-dark-text/75 leading-relaxed">
                  Direct consultation with our senior loan advisor for quick requirement assessment.
                </p>
                <p className="text-xs sm:text-sm font-bold text-navy pt-0.5">
                  {COMPANY.phoneDisplay}
                </p>
              </div>
              <div className="pt-2">
                <a
                  href={COMPANY.phoneTel}
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-secondary text-white text-xs font-semibold transition-colors active:scale-95"
                >
                  <Phone className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            {/* 2. WhatsApp Chat */}
            <div className="p-5 sm:p-7 rounded-2xl bg-ivory border border-slate-200/80 shadow-sm hover:shadow-md hover:border-gold/50 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2.5 sm:space-y-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#25D366] text-[#072B1A] flex items-center justify-center shadow-sm">
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-[#072B1A] text-[#25D366]" aria-hidden="true" />
                </div>
                <h3 className="font-playfair text-base sm:text-lg font-bold text-navy">
                  WhatsApp
                </h3>
                <p className="text-xs text-dark-text/75 leading-relaxed">
                  Send your queries or document checklists for real-time messaging on WhatsApp.
                </p>
                <p className="text-xs sm:text-sm font-bold text-navy pt-0.5">
                  {COMPANY.whatsappNumber}
                </p>
              </div>
              <div className="pt-2">
                <a
                  href={COMPANY.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-[#072B1A] text-xs font-bold transition-colors active:scale-95"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-[#072B1A] text-[#25D366]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* 3. Official Email */}
            <div className="p-5 sm:p-7 rounded-2xl bg-ivory border border-slate-200/80 shadow-sm hover:shadow-md hover:border-gold/50 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2.5 sm:space-y-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-navy text-gold flex items-center justify-center border border-gold/30">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </div>
                <h3 className="font-playfair text-base sm:text-lg font-bold text-navy">
                  Email Inquiry
                </h3>
                <p className="text-xs text-dark-text/75 leading-relaxed">
                  Send detailed loan proposals, enterprise financials, or documentation queries.
                </p>
                <p className="text-xs font-bold text-navy pt-0.5 break-all">
                  {COMPANY.email}
                </p>
              </div>
              <div className="pt-2">
                <a
                  href={COMPANY.emailMailto}
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-secondary text-white text-xs font-semibold transition-colors active:scale-95"
                >
                  <Mail className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              </div>
            </div>

            {/* 4. Instagram Profile */}
            <div className="p-5 sm:p-7 rounded-2xl bg-ivory border border-slate-200/80 shadow-sm hover:shadow-md hover:border-gold/50 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2.5 sm:space-y-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shadow-sm">
                  <InstagramIcon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </div>
                <h3 className="font-playfair text-base sm:text-lg font-bold text-navy">
                  Instagram
                </h3>
                <p className="text-xs text-dark-text/75 leading-relaxed">
                  Follow our official Instagram handle for financial updates and loan insights.
                </p>
                <p className="text-xs sm:text-sm font-bold text-navy pt-0.5">
                  {COMPANY.instagram.handle}
                </p>
              </div>
              <div className="pt-2">
                <a
                  href={COMPANY.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-secondary text-white text-xs font-semibold transition-colors active:scale-95"
                >
                  <InstagramIcon className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>View Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <LocationSection />
    </>
  );
}
