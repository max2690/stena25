"use client";

import { MapPin } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const cities = [
  "Находка",
  "Врангель",
  "Партизанск",
  "Фокино",
  "Большой Камень",
];

export function Locations() {
  return (
    <AnimatedSection className="section-py">
      <div className="container-page">
        <h2 className="heading-section text-balance">
          Работаем по всему{" "}
          <span className="text-accent">Приморскому краю</span>
        </h2>

        <p className="mt-6 max-w-3xl text-white/70 leading-relaxed">
          Выполняем механизированную штукатурку стен и потолков на объектах
          любой сложности по всему Приморскому краю.
        </p>

        <div className="mt-8 flex flex-wrap gap-2 sm:mt-10 sm:gap-3">
          {cities.map((city) => (
            <span
              key={city}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-graphite-card px-3.5 py-2 text-xs font-semibold sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <MapPin className="h-4 w-4 text-accent" aria-hidden />
              {city}
            </span>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
