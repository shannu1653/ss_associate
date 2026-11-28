import { Metadata } from "next";
import Link from "next/link";
import { Home, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-ivory-light px-4 py-20">
      <div className="max-w-md w-full text-center space-y-6 p-8 rounded-2xl bg-white border border-slate-200 shadow-luxury">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-navy text-gold font-playfair text-2xl font-bold border border-gold/40">
          404
        </div>
        <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-navy">
          Page Not Found
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          The requested financial service or advisory page could not be located. Explore our services or return to the homepage.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-navy hover:bg-navy-secondary text-white text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4 text-gold" />
            <span>Return Home</span>
          </Link>
          <a
            href={COMPANY.phoneTel}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-ivory hover:bg-slate-200 text-navy text-sm font-semibold border border-slate-300 transition-colors"
          >
            <Phone className="w-4 h-4 text-gold" />
            <span>Call Support</span>
          </a>
        </div>
      </div>
    </div>
  );
}
