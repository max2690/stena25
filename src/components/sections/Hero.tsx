"use client";

import { Check, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { SITE } from "@/lib/constants";
import { MEDIA_PATHS } from "@/lib/images";
import { slideFromLeft, slideFromRight } from "@/lib/motion";
import { reachGoal } from "@/lib/metrika";
import { Button } from "@/components/ui/Button";
import { MediaImage } from "@/components/ui/MediaImage";

const perks = [
  "Работаем по маякам",
  "Современное оборудование",
  "Чисто и аккуратно",
  "Гарантия на работы",
];

export function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden pt-[calc(3.75rem+env(safe-area-inset-top))] pb-8 sm:pb-16 lg:min-h-screen lg:pt-24">
      <div className="absolute inset-0 bg-gradient-to-br from-graphite via-graphite to-graphite-light" />
      <motion.div
        aria-hidden
        animate={{ x: [0, 12, 0], y: [0, -8, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -right-32 h-64 w-64 rounded-full bg-accent/5 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="container-page relative grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideFromLeft}
          className="order-2 lg:order-1"
        >
          <p className="mb-3 text-[10px] font-bold uppercase leading-snug tracking-[0.15em] text-accent xs:text-xs sm:mb-4 sm:text-sm sm:tracking-[0.2em]">
            Механизированная штукатурка стен в Находке
          </p>
          <h1 className="text-[1.75rem] font-black uppercase leading-[1.08] tracking-tight xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
            Ровные стены.
            <br />
            <span className="text-accent">Честные сроки.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:mt-6 sm:text-base md:text-lg">
            Механизированная штукатурка стен и потолков в квартирах, домах и
            коммерческих помещениях.
          </p>

          <ul className="mt-6 grid gap-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-3">
            {perks.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="flex items-center gap-2.5 text-sm text-white/80"
              >
                <Check className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                {item}
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.5 }}
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4"
          >
            <Button href="#contacts" variant="primary">
              Рассчитать стоимость
            </Button>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => reachGoal("whatsapp_click")}
              className="btn-neon-outline touch-target inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-accent px-6 py-3.5 text-base font-bold text-accent sm:w-auto sm:rounded-lg sm:py-3 sm:text-sm md:text-base"
            >
              <MessageCircle className="h-5 w-5 shrink-0" />
              Написать в WhatsApp
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideFromRight}
          className="relative order-1 aspect-[16/10] w-full overflow-hidden sm:aspect-[4/3] lg:order-2 lg:aspect-square"
        >
          <div className="absolute -inset-2 rounded-2xl bg-accent/10 blur-2xl sm:-inset-4" />
          <MediaImage
            src={MEDIA_PATHS.hero}
            alt="Штукатурная станция для механизированной штукатурки стен"
            placeholderVariant="hero"
            placeholderLabel="01-hero / station-rabota.jpg"
            imageClassName="rounded-xl object-cover ring-1 ring-white/10 sm:rounded-2xl"
            priority
            sizes="100vw"
          />
        </motion.div>
      </div>
    </section>
  );
}
