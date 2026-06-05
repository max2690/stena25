"use client";

import { motion } from "framer-motion";
import { CountUp } from "@/components/ui/CountUp";

const stats = [
  { to: 7, suffix: "+", label: "лет опыта" },
  { to: 500, suffix: "+", label: "объектов выполнено" },
  { to: 98, suffix: "%", label: "клиентов рекомендуют" },
  { to: 2, suffix: " года", label: "гарантии" },
];

export function Stats() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="border-y border-white/10 bg-graphite-light py-10 sm:py-12 md:py-16"
    >
      <div className="container-page grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="px-1 text-center"
          >
            <p className="text-2xl font-black text-accent xs:text-3xl md:text-4xl lg:text-5xl">
              <CountUp to={stat.to} suffix={stat.suffix} duration={2.4} />
            </p>
            <p className="mt-1.5 text-xs leading-tight text-white/60 sm:mt-2 sm:text-sm md:text-base">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
