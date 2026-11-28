export interface CompanyInfo {
  name: string;
  tagline: string;
  websiteUrl: string;
  phone: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsappNumber: string;
  whatsappLink: string;
  email: string;
  emailMailto: string;
  instagram: {
    handle: string;
    url: string;
  };
  address: {
    line1: string;
    line2: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    full: string;
    googleMapsUrl: string;
  };
  officeHours: string;
  serviceArea: string;
  legalEntityNote: string;
}

export const COMPANY: CompanyInfo = {
  name: "SS ASSOCIATE",
  tagline: "YOUR TRUSTED FINANCIAL PARTNER",
  websiteUrl: "https://ssassociate.in",
  phone: "9966176595",
  phoneDisplay: "+91 99661 76595",
  phoneTel: "tel:+919966176595",
  whatsappNumber: "+919966176595",
  whatsappLink: "https://wa.me/919966176595?text=Hello%20SS%20Associate,%20I%20would%20like%20to%20enquire%20about%20loan%20assistance.",
  email: "SSASSOCIATE723@GMAIL.COM",
  emailMailto: "mailto:SSASSOCIATE723@GMAIL.COM",
  instagram: {
    handle: "@SS_ASSOCIATE723",
    url: "https://www.instagram.com/ss_associate723/",
  },
  address: {
    line1: "Greenlands Apartment, Flat No. 304",
    line2: "Beside RBL Bank",
    area: "Begumpet",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500016",
    country: "India",
    full: "Greenlands Apartment, Flat No. 304, Beside RBL Bank, Begumpet, Hyderabad, Telangana – 500016, India",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Greenlands+Apartment+Beside+RBL+Bank+Begumpet+Hyderabad+Telangana+500016",
  },
  officeHours: "Monday to Saturday: 10:00 AM – 7:00 PM (Sunday by prior appointment)",
  serviceArea: "Hyderabad, Secunderabad & Telangana Region",
  legalEntityNote: "SS Associate provides professional financial consultancy and loan facilitation assistance. Final loan approval, interest rates, tenure, and sanctions are at the sole discretion of the respective banks and Non-Banking Financial Companies (NBFCs).",
};
