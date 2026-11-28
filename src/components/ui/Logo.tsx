import Link from "next/link";
import { COMPANY } from "@/data/company";

interface LogoProps {
  variant?: "light" | "dark" | "header";
  className?: string;
  showTagline?: boolean;
}

export function Logo({ variant = "header", className = "", showTagline = true }: LogoProps) {
  const isDark = variant === "dark";
  const isHeader = variant === "header";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2 sm:gap-2.5 transition-opacity hover:opacity-95 shrink min-w-0 ${className}`}
    >
      {/* Monogram Crest Emblem */}
      <div
        className={`relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border font-playfair font-bold shadow-sm transition-all duration-300 group-hover:border-gold group-hover:shadow-gold-glow ${
          isDark
            ? "border-gold/60 bg-navy-secondary text-gold"
            : isHeader
            ? "border-gold/50 bg-navy-secondary text-gold md:border-gold/40 md:bg-navy md:text-gold"
            : "border-gold/40 bg-navy text-gold"
        }`}
      >
        <span className="text-base sm:text-lg tracking-wider">SS</span>
        {/* Subtle inner corner accents */}
        <div className="absolute inset-0.5 rounded-[4px] border border-gold/20 pointer-events-none" />
      </div>

      {/* Brand Wordmark & Tagline */}
      <div className="flex flex-col text-left min-w-0">
        <span
          className={`font-playfair text-sm sm:text-base lg:text-lg font-bold tracking-wider leading-tight transition-colors truncate ${
            isDark
              ? "text-white group-hover:text-gold-light"
              : isHeader
              ? "text-white md:text-navy group-hover:text-gold-light md:group-hover:text-gold-dark"
              : "text-navy group-hover:text-gold-dark"
          }`}
        >
          {COMPANY.name}
        </span>
        {showTagline && (
          <span
            className={`text-[8px] sm:text-[9px] font-medium tracking-[0.16em] uppercase truncate hidden xs:block ${
              isDark
                ? "text-gold-light/80"
                : isHeader
                ? "text-gold-light/80 md:text-muted"
                : "text-muted"
            }`}
          >
            {COMPANY.tagline}
          </span>
        )}
      </div>
    </Link>
  );
}
