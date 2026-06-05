"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    n: 1,
    title: "Вы оставляете заявку",
    text: "Заполняете форму на сайте или звоните — фиксируем ваш запрос.",
  },
  {
    n: 2,
    title: "Выезд на замер",
    text: "Бесплатно приезжаем на объект, оцениваем объём и состояние стен.",
  },
  {
    n: 3,
    title: "Расчёт сметы",
    text: "Прозрачная смета без скрытых работ — согласовываем до старта.",
  },
  {
    n: 4,
    title: "Выполнение работ",
    text: "Механизированная штукатурка по маякам, соблюдение сроков и чистота на объекте.",
  },
  {
    n: 5,
    title: "Сдача объекта",
    text: "Приёмка работ, гарантия до 2 лет — ровные стены готовы под отделку.",
  },
];

function ProcessStep({
  step,
  index,
  total,
  scrollYProgress,
}: {
  step: (typeof steps)[0];
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  const segment = 1 / total;
  const start = index * segment;
  const peak = start + segment * 0.35;
  const end = (index + 1) * segment;

  const opacity = useTransform(
    scrollYProgress,
    [Math.max(0, start - 0.02), start, peak, end - 0.05, end],
    [0, 0.4, 1, 1, 0]
  );
  const scale = useTransform(
    scrollYProgress,
    [start, peak, end],
    [0.92, 1, 0.96]
  );
  const y = useTransform(scrollYProgress, [start, end], [80, -40]);

  return (
    <motion.div
      style={{ opacity, scale, y }}
      className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
    >
      <span className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-accent">
        Шаг {step.n}
      </span>
      <h3 className="max-w-2xl text-3xl font-black uppercase leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
        {step.title}
      </h3>
      <p className="mt-6 max-w-lg text-base text-white/60 sm:text-lg">
        {step.text}
      </p>
      <div className="mt-10 flex gap-2">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index
                ? "w-10 bg-accent"
                : "w-1.5 bg-white/20"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative bg-graphite"
      style={{ height: `${steps.length * 100}vh` }}
    >
      <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
        <div className="absolute left-0 right-0 top-0 z-20 h-1 bg-white/5">
          <motion.div
            className="h-full bg-accent"
            style={{ width: lineWidth }}
          />
        </div>

        <div className="container-page relative z-10 flex shrink-0 items-end justify-between pt-20 pb-4">
          <h2 className="heading-section">
            Как мы <span className="text-accent">работаем</span>
          </h2>
          <p className="hidden text-xs uppercase tracking-widest text-white/40 sm:block">
            Листайте вниз
          </p>
        </div>

        <div className="relative flex-1">
          {steps.map((step, index) => (
            <ProcessStep
              key={step.n}
              step={step}
              index={index}
              total={steps.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
