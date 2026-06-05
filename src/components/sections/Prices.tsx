"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

const prices = [
  { service: "Механизированная штукатурка стен", price: "от 250 ₽/м²" },
  { service: "Штукатурка потолков", price: "от 350 ₽/м²" },
  { service: "Шпаклевка стен", price: "от 180 ₽/м²" },
  { service: "Подготовка под покраску", price: "от 450 ₽/м²" },
];

export function Prices() {
  return (
    <AnimatedSection id="prices" className="section-py bg-graphite-light">
      <div className="container-page">
        <h2 className="heading-section">
          Ориентировочные <span className="text-accent">цены</span>
        </h2>

        <div className="mt-8 space-y-3 md:hidden">
          {prices.map((row) => (
            <article
              key={row.service}
              className="rounded-xl border border-white/10 bg-graphite-card p-4"
            >
              <p className="text-sm font-medium leading-snug text-white/90">
                {row.service}
              </p>
              <p className="mt-2 text-lg font-black text-accent">{row.price}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 hidden overflow-hidden rounded-2xl border border-white/10 md:block md:mt-10">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 bg-graphite-card">
                <th className="px-6 py-4 text-sm font-bold uppercase tracking-wider text-white/60">
                  Услуга
                </th>
                <th className="px-6 py-4 text-right text-sm font-bold uppercase tracking-wider text-accent">
                  Цена
                </th>
              </tr>
            </thead>
            <tbody>
              {prices.map((row, i) => (
                <tr
                  key={row.service}
                  className={
                    i < prices.length - 1 ? "border-b border-white/10" : ""
                  }
                >
                  <td className="px-6 py-4 text-base">{row.service}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-base font-bold text-accent">
                    {row.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-center text-sm text-white/60 sm:text-base">
          Для точного расчёта оставьте{" "}
          <a
            href="#contacts"
            className="font-semibold text-accent hover:underline"
          >
            заявку
          </a>
          .
        </p>
      </div>
    </AnimatedSection>
  );
}
