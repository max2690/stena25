"use client";

import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

type Variant = "primary" | "outline" | "ghost";

type BaseProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type Props = ButtonProps | LinkProps;

const variants: Record<Variant, string> = {
  primary:
    "btn-neon bg-accent text-graphite font-bold hover:bg-accent-dark active:bg-accent-dark",
  outline:
    "btn-neon-outline border-2 border-accent text-accent font-bold hover:bg-accent hover:text-graphite active:bg-accent active:text-graphite",
  ghost: "text-white/80 hover:text-accent transition-colors",
};

export function Button(props: Props) {
  const {
    variant = "primary",
    children,
    className = "",
    href,
    ...rest
  } = props;

  const base =
    "touch-target inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-xl sm:rounded-lg text-base sm:text-sm md:text-base cursor-pointer";

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http");
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
