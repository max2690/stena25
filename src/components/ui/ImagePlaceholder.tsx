"use client";

export type PlaceholderVariant =
  | "hero"
  | "advantages"
  | "work"
  | "before"
  | "after";

const workGradients = [
  "from-[#1a1a1a] via-[#252525] to-accent/25",
  "from-graphite-light via-graphite-card to-accent/15",
  "from-[#141414] via-accent/10 to-graphite-light",
  "from-graphite-card to-[#2a2a2a] via-accent/20",
  "from-[#0f0f0f] via-graphite-light to-accent/30",
  "from-graphite via-graphite-card to-accent/10",
  "from-[#1e1e1e] via-[#121212] to-accent/25",
  "from-graphite-light via-accent/5 to-graphite-card",
];

const variantClass: Record<PlaceholderVariant, string> = {
  hero: "from-graphite-card via-graphite-light to-accent/30",
  advantages: "from-graphite via-graphite-card to-accent/20",
  work: workGradients[0],
  before: "from-[#2a2220] via-[#1a1816] to-[#252220]",
  after: "from-[#1e1e1e] via-[#141414] to-graphite-light",
};

type Props = {
  variant?: PlaceholderVariant;
  workIndex?: number;
  label?: string;
  className?: string;
};

export function ImagePlaceholder({
  variant = "hero",
  workIndex = 0,
  label,
  className = "",
}: Props) {
  const gradient =
    variant === "work"
      ? workGradients[workIndex % workGradients.length]
      : variantClass[variant];

  return (
    <div
      className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${gradient} ${className}`}
      role="img"
      aria-label={label ?? "Изображение скоро будет добавлено"}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, transparent, transparent 12px, rgba(182,255,0,0.06) 12px, rgba(182,255,0,0.06) 24px)",
        }}
      />
      {label && (
        <span className="relative z-10 max-w-[85%] px-4 text-center text-xs font-semibold uppercase tracking-wider text-white/40 sm:text-sm">
          {label}
        </span>
      )}
    </div>
  );
}
