"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ImagePlaceholder,
  type PlaceholderVariant,
} from "@/components/ui/ImagePlaceholder";

type Props = {
  src: string;
  alt: string;
  imageClassName?: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  placeholderVariant?: PlaceholderVariant;
  workIndex?: number;
  placeholderLabel?: string;
};

/** Локальные файлы из public/media — без оптимизатора Next (избегаем false onError) */
function isLocalMedia(src: string) {
  return src.startsWith("/media/");
}

export function MediaImage({
  src,
  alt,
  imageClassName = "",
  fill = true,
  priority = false,
  sizes,
  placeholderVariant = "hero",
  workIndex = 0,
  placeholderLabel,
}: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <ImagePlaceholder
        variant={placeholderVariant}
        workIndex={workIndex}
        label={placeholderLabel ?? alt}
        className={imageClassName}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      priority={priority}
      sizes={sizes}
      className={imageClassName}
      unoptimized={isLocalMedia(src)}
      onError={() => setFailed(true)}
    />
  );
}
