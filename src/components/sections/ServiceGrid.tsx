import { SERVICES } from "@/data/services";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServiceGrid() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-ivory-light" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Financial Facilitation"
          title="Our Core Financial Services"
          subtitle="Explore comprehensive guidance across premier retail, commercial, vehicle, and educational financing products tailored to your requirements."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.slug}
              service={service}
              priority={false}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
