import Link from "next/link";
import Image from "next/image";
import { COMPANY } from "@/data/company";

interface LogoProps {
  variant?: "light" | "dark" | "header";
  className?: string;
  showTagline?: boolean;
}

export function Logo({ variant = "header", className = "" }: LogoProps) {
  const isDark = variant === "dark";
  const isHeader = variant === "header";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center transition-opacity hover:opacity-95 shrink-0 ${className}`}
      aria-label={`${COMPANY.name} - Home`}
    >
      {isHeader ? (
        <>
          {/* Mobile view (< md): dark-background version against dark petrol teal */}
          <div className="block md:hidden shrink-0">
            <Image
              src="/images/ss-associate-logo-white.png"
              alt={`${COMPANY.name} - ${COMPANY.tagline}`}
              width={1024}
              height={512}
              priority
              className="h-10 xs:h-11 sm:h-12 w-auto object-contain"
            />
          </div>
          {/* Desktop view (md+): standard version against clean white header */}
          <div className="hidden md:block shrink-0">
            <Image
              src="/images/ss-associate-logo.png"
              alt={`${COMPANY.name} - ${COMPANY.tagline}`}
              width={1024}
              height={512}
              priority
              className="h-11 md:h-12 lg:h-14 w-auto object-contain"
            />
          </div>
        </>
      ) : isDark ? (
        <div className="shrink-0">
          <Image
            src="/images/ss-associate-logo-white.png"
            alt={`${COMPANY.name} - ${COMPANY.tagline}`}
            width={1024}
            height={512}
            priority
            className="h-10 xs:h-11 sm:h-12 lg:h-14 w-auto object-contain"
          />
        </div>
      ) : (
        <div className="shrink-0">
          <Image
            src="/images/ss-associate-logo.png"
            alt={`${COMPANY.name} - ${COMPANY.tagline}`}
            width={1024}
            height={512}
            priority
            className="h-10 xs:h-11 sm:h-12 lg:h-14 w-auto object-contain"
          />
        </div>
      )}
    </Link>
  );
}
