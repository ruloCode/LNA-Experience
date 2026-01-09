"use client";

import { cn } from "@/lib/utils";
import type { ButtonProps } from "@/types";

export function Button({
  variant = "primary",
  size = "md",
  children,
  href,
  onClick,
  className,
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium tracking-wider uppercase transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-brand-burgundy text-white hover:bg-[var(--brand-burgundy-dark)] active:scale-[0.98] shadow-md hover:shadow-lg",
    secondary:
      "bg-transparent border border-brand-espresso text-brand-espresso hover:bg-brand-espresso hover:text-white active:scale-[0.98]",
    ghost:
      "bg-transparent text-brand-taupe hover:text-brand-espresso hover:bg-neutral-100",
    outline:
      "bg-transparent border border-white/30 text-white hover:bg-white/10 hover:border-white/50 active:scale-[0.98]",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-[11px]",
    md: "px-7 py-3.5 text-xs",
    lg: "px-10 py-4 text-sm",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    const isExternal = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
