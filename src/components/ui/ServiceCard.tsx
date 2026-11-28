import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Home, User, Briefcase, Car, Building2, GraduationCap } from "lucide-react";
import { ServiceItem } from "@/data/services";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  User,
  Briefcase,
  Car,
  Building2,
  GraduationCap,
};

interface ServiceCardProps {
  service: ServiceItem;
  priority?: boolean;
}

export function ServiceCard({ service, priority = false }: ServiceCardProps) {
  const IconComponent = iconMap[service.iconName] || Briefcase;

  return (
    <article className="group relative flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-[#E8E2D5] shadow-luxury hover:shadow-luxury-lg hover:border-gold/50 transition-all duration-300">
      {/* Image Banner */}
      <div className="relative h-44 xs:h-48 sm:h-52 w-full overflow-hidden bg-navy-secondary shrink-0">
        <Image
          src={service.heroImage}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/25 to-transparent" />

        {/* Icon Badge */}
        <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/95 backdrop-blur-sm text-navy shadow-md border border-gold/40 group-hover:bg-navy group-hover:text-gold transition-colors duration-300">
          <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="font-playfair text-lg sm:text-xl font-bold text-navy group-hover:text-gold-dark transition-colors duration-200 leading-snug">
            <Link
              href={service.route}
              prefetch={true}
              className="focus-visible:outline-none focus-visible:underline before:absolute before:inset-0 before:z-10"
            >
              {service.shortTitle} Assistance
            </Link>
          </h3>
          <p className="text-xs sm:text-sm text-dark-text/80 line-clamp-3 leading-relaxed">
            {service.shortDescription}
          </p>
        </div>

        {/* Action Indicator */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div
            className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-navy group-hover:text-gold-dark transition-colors"
            aria-hidden="true"
          >
            <span>Explore Details</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-1 text-gold" />
          </div>
          <span className="text-[11px] font-semibold text-muted-dark">Hyderabad</span>
        </div>
      </div>
    </article>
  );
}
