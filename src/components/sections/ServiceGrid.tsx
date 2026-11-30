"use client";

import { ServiceCard } from "../cards/ServiceCard";
import { SERVICES } from "@/constants/services";

export function ServiceGrid() {
  return (
    <section className="py-16 md:py-24 bg-surface-100 relative overflow-x-hidden" id="services">
      <div className="relative z-10 w-full px-6 lg:px-8 xl:px-12 mx-auto">
        <div className="mb-16 md:mb-20 text-center flex flex-col items-center mx-auto">
          <h2 className="text-h2 font-display font-semibold mb-4 text-gradient-orange inline-block">
            Our Expertise
          </h2>
          <p className="text-body-lg text-gray-200 max-w-2xl">
            We provide end-to-end software engineering and automation for ambitious organizations looking to dominate their market.
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          style={{ perspective: "1200px" }}
        >
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
