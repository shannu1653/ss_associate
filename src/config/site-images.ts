/**
 * ==============================================================================
 * SS ASSOCIATE — CENTRALIZED SITE PHOTOGRAPHY CONFIGURATION
 * ==============================================================================
 * 
 * All static background photographs and service imagery are centralized here.
 * To replace these online placeholders with your own custom or locally stored assets:
 * 
 * 1. Place your optimized image in the `/public/images/` directory.
 *    (e.g., `/public/images/hero.webp`)
 * 2. Update the corresponding path below:
 *    heroImage: "/images/hero.webp"
 * 
 * All components across the website consume these exports dynamically.
 */

export interface SiteImagesConfig {
  heroBackground: string;
  heroImage: string;
  aboutImage: string;
  homeLoanImage: string;
  personalLoanImage: string;
  businessLoanImage: string;
  carLoanImage: string;
  propertyLoanImage: string;
  educationLoanImage: string;
}

export const SITE_IMAGES: SiteImagesConfig = {
  // Homepage Hero Background: Premier corporate architectural high-rise reflecting luxury financial advisory
  heroBackground:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80",

  // Homepage Hero: Modern architectural estate reflecting premium financial capability
  heroImage:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",

  // About Overview: Executive corporate consultation workspace in Hyderabad
  aboutImage:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",

  // Service: Home Loan Assistance (Residential Architecture)
  homeLoanImage:
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",

  // Service: Personal Loan Assistance (Structured Financial Advisory)
  personalLoanImage:
    "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80",

  // Service: Business Loan Assistance (Commercial Enterprise / Financial District)
  businessLoanImage:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",

  // Service: Car Loan Assistance (Executive Vehicle)
  carLoanImage:
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",

  // Service: Loan Against Property / LAP (High-Value Commercial Real Estate)
  propertyLoanImage:
    "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80",

  // Service: Education Loan Assistance (Global Academic Institutions)
  educationLoanImage:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
};
