"use client";

import { useEffect, useRef, useState } from "react";
import { MEDIA_PATHS } from "@/lib/images";
import { MediaImage } from "@/components/ui/MediaImage";

type Props = {
  className?: string;
};

export function HeroMedia({ className = "" }: Props) {
  const [useImage, setUseImage] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || useImage) return;
    video.play().catch(() => {
      /* autoplay может быть заблокирован — poster остаётся */
    });
  }, [useImage]);

  if (useImage) {
    return (
      <MediaImage
        src={MEDIA_PATHS.heroPoster}
        alt="Штукатурная станция для механизированной штукатурки стен"
        placeholderVariant="hero"
        placeholderLabel="01-hero / station-rabota.jpg"
        imageClassName={`rounded-xl object-cover ring-1 ring-white/10 sm:rounded-2xl ${className}`}
        priority
        sizes="100vw"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={MEDIA_PATHS.heroPoster}
      aria-label="Штукатурная станция в работе"
      className={`h-full w-full rounded-xl object-cover ring-1 ring-white/10 sm:rounded-2xl ${className}`}
      onError={() => setUseImage(true)}
      onLoadedData={(e) => {
        const video = e.currentTarget;
        if (video.videoWidth === 0) setUseImage(true);
      }}
    >
      <source src={MEDIA_PATHS.heroVideo} type="video/mp4" />
    </video>
  );
}
