import { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for SS Associate. Understand our data discretion principles, zero-online-database architecture, and handling of financial consultation requests.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | SS Associate Hyderabad",
    description:
      "Data privacy and discretion policy for SS Associate financial consultancy in Hyderabad.",
    url: "https://ssassociate.in/privacy-policy",
    siteName: "SS ASSOCIATE",
    locale: "en_IN",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        description="Our commitment to safeguarding your personal and financial information with utmost discretion and confidentiality."
        breadcrumbs={[{ label: "Privacy Policy" }]}
        showContactCTA={false}
      />

      <article className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 text-dark-text leading-relaxed text-xs xs:text-sm sm:text-base">
          <section className="space-y-3 sm:space-y-4">
            <h2 className="font-playfair text-lg sm:text-2xl font-bold text-navy">
              1. Overview & Commitment to Discretion
            </h2>
            <p className="text-muted">
              SS Associate (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), situated at Greenlands Apartment, Flat No. 304, Beside RBL Bank, Begumpet, Hyderabad, Telangana – 500016, respects the privacy of every individual who contacts us regarding financial facilitation and loan advisory services.
            </p>
            <p className="text-muted">
              This Privacy Policy explains how we treat personal information communicated to us when you visit our website, call our advisory desk, send a message on WhatsApp, or email us.
            </p>
          </section>

          <section className="space-y-3 sm:space-y-4">
            <h2 className="font-playfair text-lg sm:text-2xl font-bold text-navy">
              2. Zero Database & Frontend-Only Architecture
            </h2>
            <p className="text-muted">
              Our website is purely an informational and direct-contact platform. We do not maintain any online user login system, customer registration portal, marketing database, or web-based lead storage servers.
            </p>
            <p className="text-muted">
              When you initiate an inquiry via telephone (tel:), WhatsApp (wa.me), or email (mailto:), your communication is conducted directly through your own chosen communications provider without being collected or stored in a web database by this website.
            </p>
          </section>

          <section className="space-y-3 sm:space-y-4">
            <h2 className="font-playfair text-lg sm:text-2xl font-bold text-navy">
              3. Information Handled During Loan Consultations
            </h2>
            <p className="text-muted">
              When you choose to engage our loan advisory services for Home Loans, Personal Loans, Business Loans, Car Loans, Loans Against Property, or Education Loans, you may voluntarily provide confidential documentation such as:
            </p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-muted">
              <li>Government KYC documents (PAN card, Aadhaar card, Passport, Voter ID)</li>
              <li>Income records (Salary slips, Form 16, Income Tax Returns, audited financials)</li>
              <li>Banking statements and existing debt schedule summaries</li>
              <li>Property ownership records, sanctioned municipal building plans, and link documents (for Home Loans and LAP)</li>
              <li>Academic admission letters and fee schedules (for Education Loans)</li>
            </ul>
          </section>

          <section className="space-y-3 sm:space-y-4">
            <h2 className="font-playfair text-lg sm:text-2xl font-bold text-navy">
              4. Strict Use & Confidentiality of Information
            </h2>
            <p className="text-muted">
              Any documentation shared with SS Associate is utilized solely for assessing loan eligibility, pre-vetting documentation completeness, and submitting approved files to relevant banks or Non-Banking Financial Companies (NBFCs) upon your explicit authorization.
            </p>
            <p className="text-muted">
              We do not sell, rent, trade, or distribute your personal or financial data to unauthorized third parties or unsolicited telemarketing agencies.
            </p>
          </section>

          <section className="space-y-3 sm:space-y-4">
            <h2 className="font-playfair text-lg sm:text-2xl font-bold text-navy">
              5. Contact Us Regarding Your Privacy
            </h2>
            <p className="text-muted">
              For any questions regarding our confidentiality practices or to request details regarding files shared with us, please reach out to our office:
            </p>
            <div className="p-4 rounded-xl bg-ivory border border-slate-200 text-xs sm:text-sm text-dark-text space-y-1">
              <p className="font-bold text-navy">{COMPANY.name}</p>
              <p>{COMPANY.address.full}</p>
              <p>Phone: {COMPANY.phoneDisplay}</p>
              <p>Email: {COMPANY.email}</p>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
