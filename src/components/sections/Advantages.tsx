"use client";

import { motion } from "framer-motion";
import {
  Award,
  Calendar,
  Check,
  Cpu,
  FileText,
  Shield,
  Users,
} from "lucide-react";
import { EASE_OUT } from "@/lib/motion";
import { ParallaxTexture } from "@/components/ui/ParallaxTexture";
import { MediaImage } from "@/components/ui/MediaImage";
import { MEDIA_PATHS } from "@/lib/images";

const items = [
  { icon: Cpu, text: "Современное оборудование" },
  { icon: Users, text: "Опытные специалисты" },
  { icon: Calendar, text: "Соблюдение сроков" },
  { icon: FileText, text: "Честная смета" },
  { icon: Award, text: "Без посредников" },
  { icon: Shield, text: "Гарантия качества" },
];

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
};

const checkVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 400, damping: 18 },
  },
};

export function Advantages() {
  return (
    <ParallaxTexture id="advantages" className="section-py bg-graphite-light">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="order-2 lg:order-1">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-section"
            >
              Почему выбирают{" "}
              <span className="text-accent">STENA25</span>
            </motion.h2>

            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={listVariants}
              className="mt-6 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4"
            >
              {items.map((item) => (
                <motion.li
                  key={item.text}
                  variants={itemVariants}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-graphite-card px-3 py-3.5 sm:px-4 sm:py-4"
                >
                  <motion.span variants={checkVariants} className="shrink-0">
                    <Check className="h-5 w-5 text-accent" aria-hidden />
                  </motion.span>
                  <item.icon className="h-5 w-5 shrink-0 text-white/40 sm:h-6 sm:w-6" aria-hidden />
                  <span className="text-sm font-semibold md:text-base">
                    {item.text}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
            className="relative order-1 aspect-[16/10] overflow-hidden sm:aspect-[4/3] lg:order-2"
          >
            <MediaImage
              src={MEDIA_PATHS.advantages}
              alt="Объект после механизированной штукатурки стен"
              placeholderVariant="advantages"
              placeholderLabel="02-advantages / gotovyj-obekt.jpg"
              imageClassName="rounded-2xl object-cover ring-1 ring-white/10"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </ParallaxTexture>
  );
}
