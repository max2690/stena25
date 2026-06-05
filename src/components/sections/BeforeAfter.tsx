"use client";

import { motion } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { MediaImage } from "@/components/ui/MediaImage";
import { MEDIA_PATHS } from "@/lib/images";

export function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(98, Math.max(2, x)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updatePosition(e.clientX);
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <section className="section-py relative overflow-hidden bg-graphite-light">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <h2 className="heading-section">
            Ваши стены через{" "}
            <span className="text-accent">5 дней</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">
            Двигайте ползунок — сравните «до» и «после» механизированной
            штукатурки
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          ref={containerRef}
          className="relative mx-auto mt-10 aspect-[4/3] max-w-4xl cursor-ew-resize select-none overflow-hidden rounded-2xl border border-white/10 shadow-[0_0_60px_rgba(182,255,0,0.08)] sm:mt-12"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div className="absolute inset-0 overflow-hidden bg-graphite">
            <MediaImage
              src={MEDIA_PATHS.beforeAfter.before}
              alt="Стены до штукатурки"
              placeholderVariant="before"
              placeholderLabel="Добавьте do-steny.jpg в media/04-before-after"
              imageClassName="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
            />
            <div className="pointer-events-none absolute bottom-6 left-6 z-10 rounded-lg bg-red-500/20 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-red-300">
              До
            </div>
          </div>

          <div
            className="absolute inset-0 overflow-hidden bg-graphite"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <MediaImage
              src={MEDIA_PATHS.beforeAfter.after}
              alt="Стены после механизированной штукатурки"
              placeholderVariant="after"
              placeholderLabel="Добавьте posle-steny.jpg в media/04-before-after"
              imageClassName="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
            />
            <div className="pointer-events-none absolute bottom-6 right-6 z-10 rounded-lg bg-accent/20 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-accent">
              После
            </div>
          </div>

          <div
            className="pointer-events-none absolute bottom-0 top-0 z-20 w-1 bg-accent shadow-[0_0_20px_#B6FF00]"
            style={{ left: `${position}%`, transform: "translateX(-50%)" }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent bg-graphite shadow-[0_0_24px_rgba(182,255,0,0.5)]">
              <span className="text-lg font-black text-accent">↔</span>
            </div>
          </div>

          <input
            type="range"
            min={2}
            max={98}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
            aria-label="Сравнение до и после"
          />
        </motion.div>
      </div>
    </section>
  );
}
