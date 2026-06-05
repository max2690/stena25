"use client";

import { motion } from "framer-motion";
import { Building2, Layers, Paintbrush, Square } from "lucide-react";
import { fadeUpBlur, staggerCards } from "@/lib/motion";
import { ParallaxTexture } from "@/components/ui/ParallaxTexture";

const services = [
  {
    icon: Building2,
    title: "Механизированная штукатурка стен",
    description:
      "Выравнивание стен гипсовыми смесями с помощью штукатурной станции. Ровная геометрия по маякам, высокая скорость работ.",
  },
  {
    icon: Square,
    title: "Штукатурка потолков",
    description:
      "Механизированная штукатурка потолков в квартирах и домах. Идеальная плоскость под покраску или натяжные потолки.",
  },
  {
    icon: Layers,
    title: "Шпаклевка стен",
    description:
      "Финишная шпаклевка стен после штукатурки. Гладкая поверхность без бугров и раковин под декоративную отделку.",
  },
  {
    icon: Paintbrush,
    title: "Подготовка стен под покраску",
    description:
      "Комплексная подготовка: штукатурка, шпаклевка, грунтовка. Стены готовы к покраске или обоям без переделок.",
  },
];

export function Services() {
  return (
    <ParallaxTexture id="services" className="section-py">
      <div className="container-page">
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="heading-section"
        >
          Что мы <span className="text-accent">делаем</span>
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={staggerCards}
          className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
        >
          {services.map((service) => (
            <motion.article
              key={service.title}
              variants={fadeUpBlur}
              className="group rounded-xl border border-white/10 bg-graphite-card/90 p-5 backdrop-blur-sm sm:rounded-2xl sm:p-6"
            >
              <service.icon
                className="h-10 w-10 text-accent transition-transform duration-300 group-hover:scale-110"
                aria-hidden
              />
              <h3 className="mt-4 text-lg font-bold leading-tight">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                {service.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </ParallaxTexture>
  );
}
