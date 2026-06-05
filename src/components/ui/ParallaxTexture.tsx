"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function ParallaxTexture({ children, className = "", id }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.03, 0.06, 0.03]);

  return (
    <section ref={ref} id={id} className={`relative overflow-hidden ${className}`}>
      <motion.div
        aria-hidden
        style={{ y, opacity }}
        className="pointer-events-none absolute -inset-[20%] z-0 concrete-texture"
      />
      <div className="relative z-10">{children}</div>
    </section>
  );
}
