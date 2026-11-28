import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { SITE_IMAGES } from "@/config/site-images";

export function FinancialServiceJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["FinancialService", "LocalBusiness"],
    "@id": "https://ssassociate.in/#organization",
    name: COMPANY.name,
    legalName: COMPANY.name,
    alternateName: "SS Associate Hyderabad",
    description: "Professional loan consultancy and financial facilitation services in Begumpet, Hyderabad for Home Loans, Personal Loans, Business Loans, Car Loans, Loans Against Property, and Education Loans.",
    url: "https://ssassociate.in",
    logo: "https://ssassociate.in/images/logo.svg",
    telephone: COMPANY.phoneDisplay,
    email: COMPANY.email,
    priceRange: "₹₹",
    image: [
      SITE_IMAGES.heroImage
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${COMPANY.address.line1}, ${COMPANY.address.line2}`,
      addressLocality: COMPANY.address.area,
      addressRegion: COMPANY.address.state,
      postalCode: COMPANY.address.pincode,
      addressCountry: "IN"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "17.4435",
      longitude: "78.4632"
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00"
      }
    ],
    sameAs: [
      COMPANY.instagram.url
    ],
    areaServed: [
      {
        "@type": "City",
        name: "Hyderabad"
      },
      {
        "@type": "City",
        name: "Secunderabad"
      },
      {
        "@type": "AdministrativeArea",
        name: "Telangana"
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Financial Facilitation Services",
      itemListElement: SERVICES.map((service, index) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
          url: `https://ssassociate.in${service.route}`
        },
        position: index + 1
      }))
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://ssassociate.in/#website",
    url: "https://ssassociate.in",
    name: COMPANY.name,
    description: "Your Trusted Financial Partner - Financial Consultancy & Loan Assistance in Begumpet, Hyderabad",
    publisher: {
      "@id": "https://ssassociate.in/#organization",
    },
    inLanguage: "en-IN",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQJsonLd({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
