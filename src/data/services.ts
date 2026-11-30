import { SITE_IMAGES } from "@/config/site-images";

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  route: string;
  title: string;
  shortTitle: string;
  tagline: string;
  iconName: "Home" | "User" | "Briefcase" | "Car" | "Building2" | "GraduationCap";
  shortDescription: string;
  heroImage: string;
  imageAlt: string;
  overview: string[];
  benefits: string[];
  considerations: string[];
  eligibility: {
    salaried: string[];
    selfEmployed: string[];
    generalNotes: string[];
  };
  documentation: {
    salaried: string[];
    selfEmployed: string[];
    propertyOrSpecific: string[];
  };
  processSteps: ProcessStep[];
  faqs: FAQItem[];
  relatedServices: {
    slug: string;
    title: string;
    route: string;
  }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "home-loan-hyderabad",
    route: "/home-loan-hyderabad",
    title: "Home Loan Assistance in Hyderabad",
    shortTitle: "Home Loan",
    tagline: "Structured guidance to finance your dream residential property in Hyderabad and Telangana",
    iconName: "Home",
    shortDescription: "Specialised guidance for purchasing apartments, independent houses, villas, or plots across Hyderabad with comprehensive lender comparison.",
    heroImage: SITE_IMAGES.homeLoanImage,
    imageAlt: "Modern luxury home architecture representing residential financing in Hyderabad",
    overview: [
      "Acquiring residential property in Hyderabad—whether a luxury high-rise apartment in Gachibowli, an independent villa in Kompally, or a gated community flat in Begumpet—is one of the most substantial financial commitments an individual or family will make.",
      "SS Associate provides structured, independent guidance to help you navigate home financing options from leading commercial banks, public sector institutions, and regulated housing finance companies (HFCs). We assist you in understanding eligibility thresholds, fee structures, interest rate types (fixed vs. floating), and legal documentation criteria.",
      "Our team coordinates documentation verification and lender interaction so you can evaluate choices with clarity, avoiding unnecessary paperwork delays and hidden charges."
    ],
    benefits: [
      "Guidance across multi-bank options to match your financial profile with the most suitable housing finance institution.",
      "Thorough review of property valuation norms and title documentation standards before bank submission.",
      "Assistance in evaluating balance transfer and top-up options for existing high-interest home loans.",
      "Clear explanation of one-time charges, processing fees, administrative costs, and stamp duty requirements.",
      "Dedicated local support in Hyderabad to manage liaison and reduce coordination friction."
    ],
    considerations: [
      "Final interest rates, loan-to-value (LTV) ratios, and sanction limits are determined exclusively by the lending institution based on underwriting policies.",
      "Property legal verification and technical valuation reports conducted by bank-empaneled advocates and engineers are mandatory.",
      "Prepayment rules, reset dates, and repo-linked benchmark rates (EBLR) vary between banks and housing finance corporations."
    ],
    eligibility: {
      salaried: [
        "Age between 21 and 60 years (or retirement age, whichever is earlier).",
        "Consistent employment history with minimum 1-2 years total experience and at least 6 months with current employer.",
        "Regular net monthly salary credited through banking channels.",
        "Healthy credit profile (recommended CIBIL score of 700+ for competitive terms)."
      ],
      selfEmployed: [
        "Age between 23 and 65 years at loan maturity.",
        "Minimum 2 to 3 years of audited or verified business operation continuity.",
        "Demonstrated profitability and cash flows reflected in Income Tax Returns (ITR).",
        "Clear banking transaction history across primary operational accounts."
      ],
      generalNotes: [
        "Co-applicants (spouse, parent, or working child) may be added to enhance borrowing capacity.",
        "Eligibility guidelines are indicative; every lender evaluates individual risk profiles and existing debt obligations (FOIR)."
      ]
    },
    documentation: {
      salaried: [
        "PAN Card and Aadhaar Card (KYC)",
        "Latest 3 to 6 months salary slips",
        "Latest 6 months bank statement showing salary credits",
        "Form 16 / ITR for the preceding 1 to 2 financial years",
        "Proof of current residential address"
      ],
      selfEmployed: [
        "PAN Card and Aadhaar Card of promoters/partners",
        "Business registration proof (GST certificate, Udyam, Partnership Deed, MOA/AOA)",
        "ITR with computation of income, balance sheet, and profit & loss statements for 2-3 years",
        "Latest 12 months current and savings bank account statements",
        "Proof of business operating address"
      ],
      propertyOrSpecific: [
        "Copy of Sale Agreement / Allotment Letter / Construction Agreement",
        "Link documents spanning 30 years (title flow verification)",
        "GHMC / HMDA approved building plan and occupancy certificate (where applicable)",
        "Latest property tax payment receipts and Encumbrance Certificate (EC)"
      ]
    },
    processSteps: [
      {
        step: 1,
        title: "Requirement Assessment",
        description: "Initial consultation to assess your property budget, required loan quantum, repayment horizon, and co-applicant eligibility."
      },
      {
        step: 2,
        title: "Comparative Evaluation",
        description: "Review of viable institutional lenders, comparing effective interest spreads, processing costs, and sanction turnaround times."
      },
      {
        step: 3,
        title: "Documentation Collation",
        description: "Structured file preparation ensuring all personal, financial, and preliminary property documents satisfy lender compliance checklists."
      },
      {
        step: 4,
        title: "Underwriting & Legal Appraisal",
        description: "Liaison with the chosen lender during credit appraisal, legal title search, and on-site technical inspection."
      },
      {
        step: 5,
        title: "Sanction & Disbursement",
        description: "Clarification of sanction terms, memorandum signing, and guidance through staged disbursement corresponding to construction milestones."
      }
    ],
    faqs: [
      {
        question: "What is the typical Loan-to-Value (LTV) ratio available for home loans in Hyderabad?",
        answer: "As per Reserve Bank of India (RBI) guidelines, lenders generally provide financing up to 90% for loan amounts up to ₹30 Lakhs, up to 80% for loans between ₹30 Lakhs and ₹75 Lakhs, and up to 75% for loans exceeding ₹75 Lakhs. The remaining portion represents your personal contribution (margin money)."
      },
      {
        question: "Can I transfer my existing home loan to another bank with a lower interest rate?",
        answer: "Yes, balance transfers are a standard facility. If your current lender charges a significantly higher rate, transferring the outstanding principal to another bank or HFC can reduce your EMI burden or loan tenure. SS Associate assists in calculating transfer viability, taking processing fees and stamp charges into account."
      },
      {
        question: "Does SS Associate guarantee home loan approval or a specific interest rate?",
        answer: "No. SS Associate acts strictly as a financial consultancy and facilitation firm. Loan approvals, rate assignments, processing charges, and sanctions are exclusively governed by the statutory underwriting standards of respective banks and NBFCs."
      },
      {
        question: "Are HMDA and GHMC approvals mandatory for availing a housing loan?",
        answer: "Yes, institutional lenders require verified municipal permissions (such as HMDA, GHMC, or relevant local body approvals) along with clear title link documents to confirm that the construction complies with local town planning regulations."
      }
    ],
    relatedServices: [
      { slug: "loan-against-property-hyderabad", title: "Loan Against Property", route: "/loan-against-property-hyderabad" },
      { slug: "personal-loan-hyderabad", title: "Personal Loan", route: "/personal-loan-hyderabad" },
      { slug: "business-loan-hyderabad", title: "Business Loan", route: "/business-loan-hyderabad" }
    ]
  },
  {
    slug: "personal-loan-hyderabad",
    route: "/personal-loan-hyderabad",
    title: "Personal Loan Guidance in Hyderabad",
    shortTitle: "Personal Loan",
    tagline: "Unsecured financial assistance tailored for urgent liquidity, medical expenses, or life milestones",
    iconName: "User",
    shortDescription: "Professional consultation for unsecured personal loans with structured documentation and institutional lender comparisons across Hyderabad.",
    heroImage: SITE_IMAGES.personalLoanImage,
    imageAlt: "Executive planning personal finances with premium modern stationery and calculator",
    overview: [
      "A personal loan is an unsecured credit facility designed to cater to immediate personal obligations—such as family medical emergencies, wedding expenditures, debt consolidation, or high-value consumer purchases—without requiring hypothecation of physical assets.",
      "Because unsecured loans carry higher underwriting scrutiny from lenders, understanding your debt-to-income ratio (Fixed Obligation to Income Ratio or FOIR) and maintaining a clean credit footprint are essential to securing favourable repayment tenures and rational interest rates.",
      "SS Associate evaluates your monthly cash flows and existing credit lines to direct your file to institutions whose underwriting criteria best match your employment profile and compensation scale."
    ],
    benefits: [
      "Zero collateral or asset pledging required by the lending institution.",
      "Guidance on optimizing your profile to secure competitive unsecured interest rates.",
      "Transparent breakdown of lender processing fees, pre-closure penalties, and foreclosure norms.",
      "Flexible tenures generally ranging between 12 months and 60 months, subject to bank policy.",
      "Direct guidance to prevent multiple simultaneous credit enquiries that can depress your CIBIL score."
    ],
    considerations: [
      "Unsecured interest rates are typically higher than asset-backed loans due to the absence of collateral.",
      "Credit scores below 700 may lead to higher risk markups or outright rejection by tier-1 commercial banks.",
      "Defaulting on an unsecured personal loan severely impairs future borrowing capacity across all regulated Indian financial institutions."
    ],
    eligibility: {
      salaried: [
        "Age between 21 and 58 years.",
        "Employed with private corporate entities, MNCs, public sector undertakings, or government bodies.",
        "Minimum continuous employment of 1 year with at least 6 months at current organization.",
        "Demonstrated minimum net monthly salary credit through authorized banking channels."
      ],
      selfEmployed: [
        "Professionals (Doctors, Chartered Accountants, Architects, Engineers, Consultants) with active practice.",
        "Minimum 2 to 3 years of continuous professional practice or business continuity.",
        "Verifiable income tax returns demonstrating requisite debt repayment capacity."
      ],
      generalNotes: [
        "Lenders review existing EMIs (credit cards, vehicle loans, etc.) to ensure total monthly deductions do not exceed 40-50% of net income."
      ]
    },
    documentation: {
      salaried: [
        "PAN Card and Aadhaar Card (Government identity and address verification)",
        "Recent 3 months salary slips with complete deduction breakdown",
        "Recent 3 to 6 months bank statement showing regular salary deposits",
        "Proof of current residence (rent agreement, utility bill, or voter ID)",
        "Employee identity card or official corporate email verification"
      ],
      selfEmployed: [
        "PAN Card and Aadhaar Card",
        "Professional degree certificate and registration with statutory body (for professionals)",
        "ITR with computation of income for the last 2 financial years",
        "6 to 12 months primary banking statements",
        "Proof of business/clinic/office operating address"
      ],
      propertyOrSpecific: [
        "Details of existing active credit facilities / loan account statements (if seeking debt consolidation)"
      ]
    },
    processSteps: [
      {
        step: 1,
        title: "Cash Flow Review",
        description: "Assessing required funding quantum, monthly repayment capacity, and existing ongoing liabilities."
      },
      {
        step: 2,
        title: "Credit Profiling",
        description: "Preliminary evaluation of credit report health and employer category according to institutional matrices."
      },
      {
        step: 3,
        title: "Lender Match",
        description: "Selecting appropriate scheduled commercial banks or regulated NBFCs with compatible underwriting parameters."
      },
      {
        step: 4,
        title: "Verification Management",
        description: "Coordinating employer verification, residential address verification, and digital authentication."
      },
      {
        step: 5,
        title: "Direct Account Credit",
        description: "Lender executes electronic loan agreement and disburses sanctioned funds directly to your verified bank account."
      }
    ],
    faqs: [
      {
        question: "Can I prepay or foreclose my personal loan before the tenure ends?",
        answer: "Most banks permit foreclosure or part-prepayment after an initial lock-in period (typically 6 to 12 months). Depending on lender guidelines and floating/fixed structure, part-payment or foreclosure charges may apply. We help you review these conditions prior to signing the loan contract."
      },
      {
        question: "Will applying through multiple banks simultaneously harm my credit score?",
        answer: "Yes. When multiple lenders perform 'hard enquiries' on your CIBIL or Experian file within a brief period, credit scoring algorithms interpret this as credit-hungry behavior, which can lower your score. SS Associate helps you shortlist the most relevant lender first to avoid multiple hard hits."
      },
      {
        question: "What is the maximum personal loan amount I can obtain in Hyderabad?",
        answer: "Loan amounts are dictated by your verified monthly net take-home pay, employer category, and existing obligations. Maximum limits typically span from ₹50,000 up to ₹40 Lakhs at the sole discretion of the lending bank."
      },
      {
        question: "How long does personal loan disbursement take?",
        answer: "For salaried applicants with complete documentation, scheduled commercial banks typically complete verification and disbursement within 2 to 5 working days, subject to internal verification cycles."
      }
    ],
    relatedServices: [
      { slug: "home-loan-hyderabad", title: "Home Loan", route: "/home-loan-hyderabad" },
      { slug: "business-loan-hyderabad", title: "Business Loan", route: "/business-loan-hyderabad" },
      { slug: "car-loan-hyderabad", title: "Car Loan", route: "/car-loan-hyderabad" }
    ]
  },
  {
    slug: "business-loan-hyderabad",
    route: "/business-loan-hyderabad",
    title: "Business Loan Facilitation in Hyderabad",
    shortTitle: "Business Loan",
    tagline: "Strategic capital advisory for enterprises, retailers, manufacturing units, and MSMEs across Hyderabad",
    iconName: "Briefcase",
    shortDescription: "Tailored debt facilitation for working capital, business expansion, machinery purchase, and operational liquidity for Hyderabad enterprises.",
    heroImage: SITE_IMAGES.businessLoanImage,
    imageAlt: "Corporate business towers representing commercial finance and enterprise growth in Hyderabad",
    overview: [
      "Hyderabad has established itself as one of India's most dynamic commercial and industrial hubs, housing robust clusters in pharmaceuticals, information technology, manufacturing, wholesale trading, and retail services across Begumpet, Balanagar, Jeedimetla, and the IT corridor.",
      "Expanding business operations, fulfilling bulk purchase orders, or upgrading equipment requires well-timed capital infusions. Business loans encompass both secured term facilities and unsecured working capital lines designed specifically for commercial organizations.",
      "SS Associate works closely with enterprise proprietors, partners, and managing directors to structure financial documentation, calculate Debt Service Coverage Ratios (DSCR), and approach compatible institutional lenders."
    ],
    benefits: [
      "Assistance for diverse business models including Sole Proprietorships, Partnerships, LLPs, and Private Limited companies.",
      "Advisory on collateral-free business loans as well as asset-backed commercial credit structures.",
      "Guidance on aligning loan repayment terms with enterprise inventory and accounts receivable cycles.",
      "Detailed financial statement structuring to clearly demonstrate operational cash generation.",
      "Minimization of application cycle times through organized, pre-vetted compliance files."
    ],
    considerations: [
      "Unsecured commercial loans require stringent proof of operational stability, turnover growth, and consistent GST filings.",
      "Interest rates reflect the perceived industry sector risk, vintage of enterprise, and historical banking conduct.",
      "Lenders verify audited financials, GST reconciliation, and statutory dues (PF, GST, Advance Tax) before sanctioning commercial limits."
    ],
    eligibility: {
      salaried: [
        "Not applicable. Business loans are designated strictly for commercial enterprises, manufacturers, traders, and registered service providers."
      ],
      selfEmployed: [
        "Minimum 3 years of verifiable enterprise business vintage (2 years for select sectors).",
        "Annual gross business turnover aligned with target lender requirements (typically ₹25 Lakhs to ₹10 Crores+).",
        "Positive net worth and demonstrated profitability across the preceding 2 consecutive financial years.",
        "Clean banking transaction records with low outward cheque returns or overdraft excesses."
      ],
      generalNotes: [
        "Enterprises registered under MSME / Udyam may be eligible for prioritized priority-sector schemes governed by institutional credit norms."
      ]
    },
    documentation: {
      salaried: [
        "Not applicable"
      ],
      selfEmployed: [
        "Entity KYC: Certificate of Incorporation / Partnership Deed / GST Registration / Udyam Aadhaar",
        "Promoter / Director KYC: PAN Card, Aadhaar Card, Address Proof, and shareholding pattern",
        "Audited Financial Statements (Balance Sheet, Profit & Loss, Schedules, Audit Report) for last 2-3 years",
        "Income Tax Returns (ITR) of the enterprise along with acknowledgment receipts for 2-3 years",
        "Last 12 months comprehensive bank statements for all active operational and CC/OD accounts",
        "Latest 12 months GST returns (GSTR-3B and GSTR-1) matching financial filings"
      ],
      propertyOrSpecific: [
        "Collateral documents (title deeds, link documents, approved layout plan) if seeking secured business credit or overdraft limits"
      ]
    },
    processSteps: [
      {
        step: 1,
        title: "Enterprise Appraisal",
        description: "Understanding your current business stage, working capital gap, capex requirement, and debt servicing capabilities."
      },
      {
        step: 2,
        title: "Financial Structuring",
        description: "Harmonizing balance sheets, turnover figures, GST filings, and cash flows to prepare a rigorous credit presentation note."
      },
      {
        step: 3,
        title: "Lender Engagement",
        description: "Approaching commercial banking divisions or specialized MSME lending arms whose underwriting appetite fits your sector."
      },
      {
        step: 4,
        title: "Due Diligence & Site Visit",
        description: "Facilitating bank manager or risk officer plant/office verification visits and responding to technical risk queries."
      },
      {
        step: 5,
        title: "Sanction & Line Setup",
        description: "Assisting through formal sanction letter execution, mortgage creation (if applicable), and disbursement of credit."
      }
    ],
    faqs: [
      {
        question: "Can newly incorporated startups with under 6 months operations apply for an unsecured business loan?",
        answer: "Standard institutional business loans typically require a minimum operational history of 2 to 3 years with audited financials and GST records. For very new entities, options are generally restricted to collateral-backed personal facilities or government credit schemes where applicable."
      },
      {
        question: "What is the difference between a term loan and a working capital / CC limit?",
        answer: "A term loan provides a one-time lump-sum disbursement repaid via equal monthly installments over a set period (typically used for capital expenditure or machinery). A Cash Credit (CC) or Overdraft (OD) facility is a revolving line against receivables and inventory where interest is charged only on the utilized amount."
      },
      {
        question: "Is collateral mandatory for all business loans in Hyderabad?",
        answer: "No. Collateral-free business loans are offered by various scheduled banks and NBFCs up to specific limits (typically up to ₹50 Lakhs to ₹75 Lakhs) based primarily on turnover and banking conduct. Higher ticket sizes usually require physical collateral such as commercial or residential property."
      },
      {
        question: "Does SS Associate charge upfront approval fees for business loans?",
        answer: "No. SS Associate operates transparently and does not guarantee sanction or demand unauthorized upfront commissions. We advise clients on lender-mandated statutory fees (processing, stamp duty, valuation) payable directly to the lending institution."
      }
    ],
    relatedServices: [
      { slug: "loan-against-property-hyderabad", title: "Loan Against Property", route: "/loan-against-property-hyderabad" },
      { slug: "home-loan-hyderabad", title: "Home Loan", route: "/home-loan-hyderabad" },
      { slug: "car-loan-hyderabad", title: "Car Loan", route: "/car-loan-hyderabad" }
    ]
  },
  {
    slug: "car-loan-hyderabad",
    route: "/car-loan-hyderabad",
    title: "Car Loan Guidance in Hyderabad",
    shortTitle: "Car Loan",
    tagline: "Seamless financing consultation for new and pre-owned vehicle acquisitions",
    iconName: "Car",
    shortDescription: "End-to-end guidance for private vehicle, luxury car, and commercial fleet financing with major auto financiers in Hyderabad.",
    heroImage: SITE_IMAGES.carLoanImage,
    imageAlt: "Luxury automobile exterior highlighting premium vehicle financing assistance",
    overview: [
      "Purchasing a vehicle—whether a family automobile, an executive luxury sedan, or an electric vehicle (EV)—involves evaluating interest calculation methods, on-road funding proportions, hypothecation procedures, and tenure flexibility.",
      "Auto loans are secured credit products where the underlying vehicle is hypothecated to the financier until the loan is fully retired. Institutional financiers offer varying terms depending on whether the vehicle is brand new from an authorized dealer or a certified pre-owned car.",
      "SS Associate simplifies the auto finance landscape by clarifying dealer finance tie-ups, comparing direct bank offerings, and structuring your application for rapid processing."
    ],
    benefits: [
      "Financing guidance for both new car showroom purchases and certified used car transactions.",
      "Assistance in evaluating on-road price funding options (including ex-showroom, road tax, and insurance).",
      "Analysis of fixed versus floating rate structures and structured balloon/bullet repayment options.",
      "Guidance on hypothecation endorsement procedures with Telangana RTA (Road Transport Authority).",
      "Assistance in understanding loan pre-closure and No Objection Certificate (NOC) issuance guidelines."
    ],
    considerations: [
      "The car remains hypothecated to the lending bank until the entire principal, interest, and incidental dues are cleared and Form 35 is submitted to the RTO.",
      "Pre-owned car loans generally carry slightly higher interest rates and lower loan-to-value caps due to vehicle depreciation.",
      "Comprehensive vehicle insurance policy with lender endorsement is mandatory throughout the financing term."
    ],
    eligibility: {
      salaried: [
        "Age between 21 and 65 years at loan completion.",
        "Minimum continuous employment of 1 year with salary credited through banking channels.",
        "Sufficient disposable income after accounting for rent, existing loans, and routine household expenses.",
        "Acceptable credit history with positive repayment track record."
      ],
      selfEmployed: [
        "Business vintage of at least 2 consecutive years in current commercial activity.",
        "Filed Income Tax Returns (ITR) for the last 2 financial years with sustainable net profit.",
        "Healthy operating bank balance and regular cash inflow."
      ],
      generalNotes: [
        "Joint applications with working spouse or direct family members can be used to meet eligibility thresholds for premium and luxury car segments."
      ]
    },
    documentation: {
      salaried: [
        "Government Identity & Address: PAN Card and Aadhaar Card / Passport",
        "Salary Slips: Latest 3 months salary slips from current employer",
        "Bank Records: Latest 6 months bank statement reflecting salary credits",
        "Proforma Invoice: Quotation / proforma invoice from authorized automobile dealership"
      ],
      selfEmployed: [
        "KYC Proofs: PAN Card, Aadhaar Card, and business registration proof",
        "Financial Records: Last 2 years ITR with computation of income",
        "Bank Records: Latest 6 months operative business/savings bank statements",
        "Proforma Invoice: Official dealer quotation specifying ex-showroom, RTA charges, and insurance"
      ],
      propertyOrSpecific: [
        "For Used Car Loans: RC Copy (Registration Certificate), existing insurance policy, and vehicle inspection valuation certificate"
      ]
    },
    processSteps: [
      {
        step: 1,
        title: "Vehicle Selection & Proforma",
        description: "Choose your vehicle model and obtain an itemized proforma invoice from your preferred automobile dealership."
      },
      {
        step: 2,
        title: "Profile & Quote Comparison",
        description: "Compare institutional auto financiers regarding effective EMI, advance EMIs, processing fees, and foreclosing terms."
      },
      {
        step: 3,
        title: "Document Submission",
        description: "Collation and submission of identity, income documents, and dealer quotation to the shortlisted lender."
      },
      {
        step: 4,
        title: "Sanction & Delivery Order (DO)",
        description: "Lender reviews credit profile, approves loan, and issues the official Delivery Order directly to the dealership."
      },
      {
        step: 5,
        title: "Disbursement & Hypothecation",
        description: "Financier disburses funds to the dealer; vehicle is registered with RTA Telangana reflecting bank hypothecation."
      }
    ],
    faqs: [
      {
        question: "Can I get 100% on-road financing for a new car in Hyderabad?",
        answer: "Certain banks offer up to 90-100% of the ex-showroom price or on-road price for high-credit-tier salaried applicants working with reputed corporate firms. Final margin money requirement depends entirely on individual credit scoring and bank policy."
      },
      {
        question: "What happens after I pay off my car loan?",
        answer: "Upon full repayment, the lending institution issues a Loan Closure Certificate / No Objection Certificate (NOC) along with Form 35. You submit these documents to the Telangana Road Transport Authority (RTA) to remove the hypothecation endorsement from your vehicle's Smart Card RC."
      },
      {
        question: "Can I finance a second-hand car purchased from an individual seller?",
        answer: "Yes, leading private banks and NBFCs finance pre-owned vehicles. The vehicle must undergo a technical and market valuation by the bank's empaneled valuer, and the car's age typically must not exceed 8 to 10 years at the end of the loan tenure."
      },
      {
        question: "Are electric vehicles (EVs) eligible for special auto loan terms?",
        answer: "Many public and private sector banks offer green car loan schemes with nominal interest concessions or processing fee waivers for certified battery electric vehicles (EVs)."
      }
    ],
    relatedServices: [
      { slug: "personal-loan-hyderabad", title: "Personal Loan", route: "/personal-loan-hyderabad" },
      { slug: "business-loan-hyderabad", title: "Business Loan", route: "/business-loan-hyderabad" },
      { slug: "home-loan-hyderabad", title: "Home Loan", route: "/home-loan-hyderabad" }
    ]
  },
  {
    slug: "loan-against-property-hyderabad",
    route: "/loan-against-property-hyderabad",
    title: "Loan Against Property (LAP) in Hyderabad",
    shortTitle: "Loan Against Property",
    tagline: "Unlock high-value liquidity by mortgaging residential, commercial, or industrial real estate",
    iconName: "Building2",
    shortDescription: "Structured mortgage financing against existing residential or commercial property in Hyderabad with long tenures and lower interest rates.",
    heroImage: SITE_IMAGES.propertyLoanImage,
    imageAlt:
      "Modern luxury two-story villa with glass balconies and ambient lighting for Loan Against Property in Hyderabad — SS Associate",
    overview: [
      "A Loan Against Property (LAP)—also referred to as a mortgage loan—is a secured lending facility where you pledge a clear-titled residential, commercial, or industrial property to access substantial funds without liquidating ownership.",
      "Because the loan is backed by physical real estate collateral, lending institutions are generally able to offer significantly lower interest rates and extended repayment tenures (often up to 15 years) compared to unsecured borrowing options.",
      "SS Associate guides Hyderabad property owners through the intricacies of legal title tracing, encumbrance verification, fair market valuation, and lender comparison to ensure smooth mortgage creation."
    ],
    benefits: [
      "Higher borrowing quantum proportional to the market valuation of your mortgaged property.",
      "Substantially lower interest rates compared to unsecured personal or business loans.",
      "Comfortable repayment tenures spanning up to 10 to 15 years, reducing monthly EMI cash outflows.",
      "Funds can be utilized for broad financial purposes (business expansion, debt consolidation, overseas education, or major medical requirements).",
      "Continued ownership and full occupancy/operational use of the property during the loan tenure."
    ],
    considerations: [
      "Property must possess unencumbered, clear, and marketable title without ongoing litigation or partition disputes.",
      "Failure to service mortgage EMIs can empower the lender to initiate recovery proceedings under the SARFAESI Act, 2002.",
      "Valuation of property and acceptable LTV (typically 50% to 65% of market value) are determined by bank-empaneled technical experts."
    ],
    eligibility: {
      salaried: [
        "Age between 25 and 60 years.",
        "Continuous employment with documented monthly salary credits.",
        "Property owned individually or jointly with co-applicant who is part of the application.",
        "Demonstrated repayment capacity beyond the collateral security value."
      ],
      selfEmployed: [
        "Business operational vintage of 3+ years with sustained financial viability.",
        "Income Tax Returns (ITR) and audited financials for preceding 2 to 3 years.",
        "Clear banking transaction history with healthy average quarterly balance.",
        "All co-owners of the offered property must join as co-applicants."
      ],
      generalNotes: [
        "Commercial properties, residential apartments, independent bungalows, and approved industrial sheds are eligible subject to bank credit policy."
      ]
    },
    documentation: {
      salaried: [
        "KYC of borrower and all property co-owners: PAN, Aadhaar, Passport / Voter ID",
        "Income Proof: 3 months pay slips, 2 years Form 16 / ITR, 6 months bank statement",
        "Property Proof: Registered Title Deed, link documents spanning 30 years, sanctioned plan, latest property tax receipt, and Encumbrance Certificate (EC)"
      ],
      selfEmployed: [
        "KYC Proofs of enterprise, partners/directors, and all registered property co-owners",
        "Audited balance sheets, Profit & Loss statements, computation of income, and ITR for 3 years",
        "Operating bank statements (current and savings) for last 12 months",
        "Complete chain of registered title documents, municipal approval, occupancy certificate, and EC"
      ],
      propertyOrSpecific: [
        "Original Title Deeds (deposited with lender upon mortgage execution)",
        "Latest Encumbrance Certificate (Form 15 / Form 16 from Telangana IGRS)",
        "Approved building plan copy from GHMC, HMDA, or relevant urban local authority"
      ]
    },
    processSteps: [
      {
        step: 1,
        title: "Collateral & Need Analysis",
        description: "Assessing property type, approximate market valuation, desired loan quantum, and repayment horizon."
      },
      {
        step: 2,
        title: "Preliminary Document Scrutiny",
        description: "Review of 30-year link documents, municipal approvals, and tax receipts to preempt title defects."
      },
      {
        step: 3,
        title: "Legal & Technical Audit",
        description: "Lender-empaneled advocate executes title search report (TSR) while empaneled engineer conducts physical site valuation."
      },
      {
        step: 4,
        title: "Credit Sanction & Terms",
        description: "Credit committee reviews borrower debt servicing ratio (FOIR/DSCR) and issues formal mortgage sanction letter."
      },
      {
        step: 5,
        title: "Mortgage Execution & Funding",
        description: "Registration of Memorandum of Deposit of Title Deeds (MODTD) at the Sub-Registrar Office and loan disbursement."
      }
    ],
    faqs: [
      {
        question: "Can I take a loan against property if the property is co-owned?",
        answer: "Yes, but all co-owners of the property must sign the loan agreement as co-applicants, regardless of whether they have independent income streams. This is a mandatory legal requirement for mortgage creation."
      },
      {
        question: "Can I avail a loan against an ongoing under-construction property?",
        answer: "Most banks require property to be fully constructed with an Occupancy Certificate (OC) or near completion for Loan Against Property. Under-construction purchases are typically financed via standard home loans rather than mortgage equity loans."
      },
      {
        question: "What is MODT and why is it required for a Loan Against Property in Hyderabad?",
        answer: "MODT stands for Memorandum of Deposit of Title Deeds. In Telangana, lenders execute and register this legal deed at the jurisdictional Sub-Registrar Office to record constructive mortgage over the title deeds. Applicable state stamp duty and registration charges apply."
      },
      {
        question: "How is LAP different from a standard Home Loan?",
        answer: "A home loan is specifically restricted to purchasing, constructing, or renovating residential property. A Loan Against Property is an open-ended mortgage loan where funds can be deployed for general business liquidity, debt consolidation, or other lawful personal needs."
      }
    ],
    relatedServices: [
      { slug: "home-loan-hyderabad", title: "Home Loan", route: "/home-loan-hyderabad" },
      { slug: "business-loan-hyderabad", title: "Business Loan", route: "/business-loan-hyderabad" },
      { slug: "education-loan-hyderabad", title: "Education Loan", route: "/education-loan-hyderabad" }
    ]
  },
  {
    slug: "education-loan-hyderabad",
    route: "/education-loan-hyderabad",
    title: "Education Loan Advisory in Hyderabad",
    shortTitle: "Education Loan",
    tagline: "Academic financing guidance for premier domestic colleges and overseas universities",
    iconName: "GraduationCap",
    shortDescription: "Specialised advisory for higher education funding in India and top study destinations abroad (USA, UK, Canada, Australia, Europe).",
    heroImage: SITE_IMAGES.educationLoanImage,
    imageAlt: "University students walking on modern campus representing higher education financing",
    overview: [
      "Pursuing graduate, postgraduate, or doctoral studies—especially in world-class institutions across the United States, United Kingdom, Canada, Australia, Germany, or premier Indian universities—requires comprehensive financial planning covering tuition, living expenses, travel, and health insurance.",
      "Education loans are structured to support aspiring students through collateral-free facilities (up to institutional limits based on university ranking) or secured facilities (backed by residential or commercial property).",
      "SS Associate guides students and parent co-borrowers in Hyderabad through lender appraisal criteria, visa-compliant disbursement letters, foreign exchange remit options, and moratorium terms."
    ],
    benefits: [
      "Advisory covering both secured (collateral-backed) and unsecured (merit/university-tier-backed) education loans.",
      "Comprehensive funding guidance covering 100% of tuition fees, accommodation, living expenses, books, laptop, and travel.",
      "Assistance in securing official in-principle sanction letters required for overseas student visa processing (e.g., US I-20 / UK CAS).",
      "Guidance on moratorium period structures (course duration plus 6 to 12 months grace period before EMI starts).",
      "Tax benefit guidance under Section 80E of the Indian Income Tax Act on education loan interest payments."
    ],
    considerations: [
      "Parent, legal guardian, or working spouse is mandatory as co-borrower/guarantor for education loans in India.",
      "Unsecured education loans for overseas study depend heavily on GRE/GMAT/IELTS scores, undergraduate CGPA, and university global tier ranking.",
      "Exchange rate fluctuations must be planned for when borrowing in INR for overseas tuition payable in USD, GBP, EUR, or CAD."
    ],
    eligibility: {
      salaried: [
        "Student: Indian national with secured admission in recognized Indian or overseas higher educational institution.",
        "Co-borrower (Parent / Guardian): Regular salaried employment with sufficient income to service interest during moratorium where required.",
        "Clear credit record for co-borrower with acceptable CIBIL profile."
      ],
      selfEmployed: [
        "Student: Merit-based admission through entrance exams (JEE, CAT, NEET, GRE, GMAT, TOEFL, IELTS) or direct university acceptance.",
        "Co-borrower (Parent / Guardian): Business continuity of 2+ years with filed ITRs showing stable earnings.",
        "Demonstrated banking conduct and financial stability."
      ],
      generalNotes: [
        "Colleges and universities must be recognized by UGC, AICTE, government bodies, or recognized international educational accreditation boards."
      ]
    },
    documentation: {
      salaried: [
        "Student KYC: PAN Card, Aadhaar Card, Passport (mandatory for overseas studies)",
        "Academic Records: 10th, 12th, Degree marks sheets, entrance test scorecards (GRE/GMAT/IELTS/TOEFL)",
        "Admission Proof: Official admission offer letter, I-20 (USA), CAS (UK), and itemized fee breakdown",
        "Co-Borrower Income: PAN, Aadhaar, 3 months salary slips, 6 months bank statement, Form 16 / ITR"
      ],
      selfEmployed: [
        "Student KYC, academic records, entrance exam scores, and formal admission confirmation letter",
        "Co-Borrower KYC: PAN Card, Aadhaar Card, business registration credentials",
        "Co-Borrower Financials: 2 years ITR with computation of income, balance sheet, and 6 months bank statement"
      ],
      propertyOrSpecific: [
        "For Secured Education Loans: Title deeds, link documents, approved building plan, and Encumbrance Certificate of collateral property"
      ]
    },
    processSteps: [
      {
        step: 1,
        title: "Course & University Review",
        description: "Review your admission offer letter, country of destination, tuition schedule, and estimated living expenditures."
      },
      {
        step: 2,
        title: "Secured vs Unsecured Evaluation",
        description: "Assess eligibility for unsecured financing based on university tier vs property-backed secured loans with lower rates."
      },
      {
        step: 3,
        title: "File Compilation & Submission",
        description: "Prepare academic portfolios, admission documentation, and co-borrower financial files for bank credit review."
      },
      {
        step: 4,
        title: "Sanction Letter Issuance",
        description: "Obtain formal conditional or unconditional sanction letter required for university deposit payment and consular visa interview."
      },
      {
        step: 5,
        title: "Disbursement & Forex Transfer",
        description: "Lender disburses tuition fees directly to the international university via SWIFT/Forex wire and credits living expenses to student account."
      }
    ],
    faqs: [
      {
        question: "What is a moratorium period in an education loan?",
        answer: "A moratorium is a repayment holiday. It typically covers the entire duration of the academic course plus an additional 6 months to 1 year after graduation (or 6 months after securing employment, whichever is earlier). Principal EMI payments commence only after this period concludes, though partial or simple interest servicing during the course is encouraged."
      },
      {
        question: "Can I obtain an education loan before receiving my student visa?",
        answer: "Yes. In fact, foreign embassies and visa consulates (such as the US Embassy for F-1 visas) require documented proof of funds and official loan sanction letters before approving student visas. Banks issue formal sanction letters upon receipt of the university admission offer."
      },
      {
        question: "Is collateral mandatory for overseas education loans?",
        answer: "No. Several leading Indian banks and specialist education NBFCs provide unsecured education loans up to ₹40 Lakhs to ₹75 Lakhs for students admitted to recognized top-ranked universities abroad, evaluated based on the student's academic merit and co-borrower financial profile."
      },
      {
        question: "Are tax benefits available on education loan repayments in India?",
        answer: "Yes. Under Section 80E of the Indian Income Tax Act, the entire interest amount paid on an education loan for higher education is eligible for tax deduction for up to 8 consecutive assessment years, with no upper monetary cap on the interest deduction."
      }
    ],
    relatedServices: [
      { slug: "home-loan-hyderabad", title: "Home Loan", route: "/home-loan-hyderabad" },
      { slug: "personal-loan-hyderabad", title: "Personal Loan", route: "/personal-loan-hyderabad" },
      { slug: "loan-against-property-hyderabad", title: "Loan Against Property", route: "/loan-against-property-hyderabad" }
    ]
  }
];
