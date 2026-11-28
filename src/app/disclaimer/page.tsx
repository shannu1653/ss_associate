import { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Financial Disclaimer",
  description:
    "Official Financial Disclaimer for SS Associate. Important disclosures regarding loan approvals, interest rates, NBFC/bank discretion, and financial consultancy.",
  alternates: {
    canonical: "/disclaimer",
  },
  openGraph: {
    title: "Financial Disclaimer | SS Associate Hyderabad",
    description:
      "Official financial disclaimer and regulatory disclosures for SS Associate loan facilitation in Hyderabad.",
    url: "https://ssassociate.in/disclaimer",
    siteName: "SS ASSOCIATE",
    locale: "en_IN",
    type: "website",
  },
};

export default function DisclaimerPage() {
  return (
    <>
      <PageHero
        eyebrow="Regulatory Disclosures"
        title="Financial Disclaimer"
        description="Statutory legal and regulatory notice governing loan facilitation, bank underwriting, and independent consultancy services."
        breadcrumbs={[{ label: "Disclaimer" }]}
        showContactCTA={false}
      />

      <article className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 text-dark-text leading-relaxed text-xs xs:text-sm sm:text-base">
          {/* Prominent Alert Box */}
          <div className="p-4 sm:p-6 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-2">
            <div className="flex items-center gap-2.5 font-bold text-sm sm:text-base">
              <ShieldAlert className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700 shrink-0" aria-hidden="true" />
              <span>Independent Financial Consultancy Notice</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-amber-800">
              SS Associate is an independent financial consulting and loan facilitation firm based in Begumpet, Hyderabad. SS Associate is NOT a bank, Non-Banking Financial Company (NBFC), or direct lender. We do not issue loans, disburse funds, or act as a repository for public deposits.
            </p>
          </div>

          <section className="space-y-3 sm:space-y-4">
            <h2 className="font-playfair text-lg sm:text-2xl font-bold text-navy">
              1. No Guarantee of Loan Approval or Sanction
            </h2>
            <p className="text-muted">
              Submission of loan documents or consultation with SS Associate does not guarantee or assure approval, sanction, or disbursement of any loan product.
            </p>
            <p className="text-muted">
              All loan applications are subjected to the strict, independent credit underwriting standards, risk policies, property legal appraisals, and technical evaluations of the respective Reserve Bank of India (RBI) regulated commercial banks, housing finance companies (HFCs), or Non-Banking Financial Companies (NBFCs).
            </p>
          </section>

          <section className="space-y-3 sm:space-y-4">
            <h2 className="font-playfair text-lg sm:text-2xl font-bold text-navy">
              2. Interest Rates, Tenures & Processing Fees
            </h2>
            <p className="text-muted">
              Any interest rates, loan-to-value (LTV) ratios, repayment tenures, processing fees, or stamp duties mentioned on this website, in marketing materials, or during initial discussions are purely indicative and subject to change without prior notice.
            </p>
            <p className="text-muted">
              The exact rate of interest (whether fixed, floating, or benchmark-linked) and associated charges are determined exclusively by the chosen lending institution based on individual applicant credit scores (CIBIL/Experian), income sustainability, debt-to-income ratios (FOIR), and collateral viability.
            </p>
          </section>

          <section className="space-y-3 sm:space-y-4">
            <h2 className="font-playfair text-lg sm:text-2xl font-bold text-navy">
              3. Independent Advisory Scope
            </h2>
            <p className="text-muted">
              The information provided on this website is for educational and general informational purposes. It does not constitute formal legal, taxation, or investment advice. Borrowers are encouraged to conduct their own due diligence and assess their repayment capability prior to signing any loan agreements.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
