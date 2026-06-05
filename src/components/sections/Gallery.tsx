"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import { ParallaxTexture } from "@/components/ui/ParallaxTexture";
import { MediaImage } from "@/components/ui/MediaImage";
import { GALLERY_ITEMS } from "@/lib/images";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, close]);

  return (
    <ParallaxTexture id="works" className="section-py bg-graphite-light">
      <div className="container-page">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="heading-section"
        >
          Наши <span className="text-accent">работы</span>
        </motion.h2>

        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-4 lg:grid-cols-3">
          {GALLERY_ITEMS.map((work, index) => (
            <motion.button
              key={work.caption}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
              whileHover={{
                scale: 1.04,
                boxShadow: "0 0 40px rgba(182, 255, 0, 0.25)",
              }}
              whileTap={{ scale: 0.98 }}
              className="gallery-card group relative aspect-square overflow-hidden rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:rounded-xl"
              onClick={() => setActiveIndex(index)}
            >
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <MediaImage
                  src={work.src}
                  alt={work.caption}
                  placeholderVariant="work"
                  workIndex={index}
                  imageClassName="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-graphite via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-90" />
              <div className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-accent/5" />
              <p className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 p-2 text-[10px] font-medium leading-tight text-white/90 xs:p-3 xs:text-xs sm:p-4 sm:text-sm">
                {work.caption}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 pb-safe sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр фото"
          onClick={close}
        >
          <button
            type="button"
            className="touch-target absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white active:bg-white/20"
            onClick={close}
            aria-label="Закрыть"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="relative max-h-[85vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
              <MediaImage
                src={GALLERY_ITEMS[activeIndex].src}
                alt={GALLERY_ITEMS[activeIndex].caption}
                placeholderVariant="work"
                workIndex={activeIndex}
                imageClassName="object-contain"
                sizes="100vw"
              />
            </div>
            <p className="mt-4 text-center text-base font-medium text-white sm:text-lg">
              {GALLERY_ITEMS[activeIndex].caption}
            </p>
          </div>
        </motion.div>
      )}
    </ParallaxTexture>
  );
}
