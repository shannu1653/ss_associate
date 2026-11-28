"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, Home, User, Briefcase, Car, Building2, GraduationCap } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Logo } from "@/components/ui/Logo";
import { MobileNavigation } from "./MobileNavigation";

const serviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  User,
  Briefcase,
  Car,
  Building2,
  GraduationCap,
};

export function Navbar() {
  const pathname = usePathname();
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close menus automatically on route change
  useEffect(() => {
    setIsServicesOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  // Outside click listener: ONLY active when dropdown is open
  useEffect(() => {
    if (!isServicesOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isServicesOpen]);

  const closeDropdown = useCallback(() => {
    setIsServicesOpen(false);
  }, []);

  const isServicesActive =
    pathname.startsWith("/home-loan") ||
    pathname.startsWith("/personal-loan") ||
    pathname.startsWith("/business-loan") ||
    pathname.startsWith("/car-loan") ||
    pathname.startsWith("/loan-against-property") ||
    pathname.startsWith("/education-loan") ||
    pathname === "/services";

  return (
    <header className="sticky top-0 z-40 w-full bg-navy md:bg-white/95 backdrop-blur-md py-2.5 sm:py-3 md:py-3.5 border-b border-navy-light/40 md:border-ivory-dark shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Brand Logo (adaptive dark teal on mobile, navy on desktop) */}
        <Logo variant="header" />

        {/* Desktop Navigation (visible on md: 768px and above) */}
        <nav className="hidden md:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
          <Link
            href="/"
            prefetch={true}
            className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              pathname === "/"
                ? "text-navy font-semibold bg-ivory"
                : "text-dark-text hover:text-navy hover:bg-ivory/60"
            }`}
          >
            Home
          </Link>

          <Link
            href="/about"
            prefetch={true}
            className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              pathname === "/about"
                ? "text-navy font-semibold bg-ivory"
                : "text-dark-text hover:text-navy hover:bg-ivory/60"
            }`}
          >
            About
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            ref={dropdownRef}
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsServicesOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                isServicesActive
                  ? "text-navy font-semibold bg-ivory"
                  : "text-dark-text hover:text-navy hover:bg-ivory/60"
              }`}
              aria-expanded={isServicesOpen}
              aria-haspopup="true"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isServicesOpen ? "rotate-180 text-gold-dark" : "text-muted"
                }`}
                aria-hidden="true"
              />
            </button>

            {/* Dropdown Menu */}
            {isServicesOpen && (
              <div
                className="absolute top-full left-0 w-80 pt-2 z-50 transform origin-top-left transition-all"
                role="menu"
                aria-orientation="vertical"
              >
                <div className="bg-white rounded-xl shadow-luxury-lg border border-slate-200/80 p-3 space-y-1">
                  <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Financial Solutions
                    </span>
                    <Link
                      href="/services"
                      prefetch={true}
                      onClick={closeDropdown}
                      className="text-xs font-semibold text-gold-dark hover:underline"
                    >
                      View All
                    </Link>
                  </div>

                  <div className="pt-1 space-y-0.5">
                    {SERVICES.map((s) => {
                      const IconComponent = serviceIcons[s.iconName] || Briefcase;
                      const isActive = pathname === s.route;
                      return (
                        <Link
                          key={s.slug}
                          href={s.route}
                          prefetch={true}
                          onClick={closeDropdown}
                          className={`flex items-start gap-3 p-2.5 rounded-lg transition-colors group ${
                            isActive
                              ? "bg-ivory text-navy font-semibold"
                              : "hover:bg-ivory/70 text-dark-text"
                          }`}
                          role="menuitem"
                        >
                          <div className="p-2 rounded-md bg-navy/5 text-navy group-hover:bg-gold/15 group-hover:text-gold-dark transition-colors shrink-0 mt-0.5">
                            <IconComponent className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-medium leading-snug group-hover:text-navy transition-colors">
                              {s.shortTitle}
                            </span>
                            <span className="text-[11px] text-muted line-clamp-1 leading-normal">
                              {s.shortDescription}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/why-choose-us"
            prefetch={true}
            className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              pathname === "/why-choose-us"
                ? "text-navy font-semibold bg-ivory"
                : "text-dark-text hover:text-navy hover:bg-ivory/60"
            }`}
          >
            Why Choose Us
          </Link>

          <Link
            href="/contact"
            prefetch={true}
            className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              pathname === "/contact"
                ? "text-navy font-semibold bg-ivory"
                : "text-dark-text hover:text-navy hover:bg-ivory/60"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right CTA Button & Mobile Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <Link
            href="/contact"
            prefetch={true}
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-gold-dark text-navy font-semibold text-sm shadow-sm hover:shadow transition-all duration-200 border border-gold-light/40 focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Contact Us</span>
          </Link>

          {/* Accessible 3-Line Mobile Hamburger Menu Button (approx 40px x 40px, flex-shrink: 0) */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="md:hidden shrink-0 w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-gold bg-navy-secondary border border-gold/40 hover:bg-navy-secondary/80 focus-visible:ring-2 focus-visible:ring-gold transition-all active:scale-95"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-sidebar"
          >
            <Menu className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Slide-In Sidebar Navigation */}
      <MobileNavigation
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
      />
    </header>
  );
}
