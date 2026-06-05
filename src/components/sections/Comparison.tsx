"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const manual = ["долго", "неровно", "перерасход материала", "срыв сроков"];
const mechanized = ["быстро", "ровно", "экономично", "качественно"];

export function Comparison() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const manualX = useTransform(scrollYProgress, [0.15, 0.5], ["0%", "-105%"]);
  const manualOpacity = useTransform(scrollYProgress, [0.1, 0.45], [1, 0.25]);
  const mechX = useTransform(scrollYProgress, [0.25, 0.6], ["105%", "0%"]);
  const mechOpacity = useTransform(scrollYProgress, [0.2, 0.55], [0.3, 1]);

  return (
    <section ref={ref} className="relative h-[160vh] sm:h-[140vh]">
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden py-16">
        <div className="container-page mb-8 sm:mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="heading-section text-center text-balance"
          >
            Почему механизированная штукатурка{" "}
            <span className="text-accent">выгоднее</span>
          </motion.h2>
        </div>

        <div className="relative mx-auto flex h-[min(70vh,520px)] w-full max-w-7xl overflow-hidden rounded-2xl border border-white/10">
          <motion.div
            style={{ x: manualX, opacity: manualOpacity }}
            className="absolute inset-y-0 left-0 z-10 flex w-1/2 min-w-[50%] flex-col justify-center border-r border-red-500/20 bg-red-500/5 p-6 sm:p-10"
          >
            <h3 className="text-lg font-bold text-red-400 sm:text-2xl">
              ❌ Ручная штукатурка
            </h3>
            <ul className="mt-6 space-y-3 sm:mt-8">
              {manual.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-2 capitalize text-white/70"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            style={{ x: mechX, opacity: mechOpacity }}
            className="absolute inset-y-0 right-0 z-20 flex w-1/2 min-w-[50%] flex-col justify-center bg-accent/5 p-6 sm:p-10"
          >
            <h3 className="text-lg font-bold text-accent sm:text-2xl">
              ✅ Механизированная штукатурка
            </h3>
            <ul className="mt-6 space-y-3 sm:mt-8">
              {mechanized.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-2 font-medium capitalize text-white/90"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-accent/50 to-transparent"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}
