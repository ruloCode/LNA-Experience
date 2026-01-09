"use client";

import { motion } from "framer-motion";
import {
  Dumbbell,
  Apple,
  Play,
  Brain,
  FileText,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { bentoCardHover } from "@/lib/animations";
import type { BentoFeature } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  Dumbbell,
  Apple,
  Play,
  Brain,
  FileText,
};

interface BentoCardProps extends BentoFeature {
  className?: string;
}

export function BentoCard({
  title,
  description,
  icon,
  size,
  accentColor = "gold",
  className,
}: BentoCardProps) {
  const Icon = iconMap[icon] || FileText;

  const sizeClasses = {
    small: "md:col-span-1 md:row-span-1",
    medium: "md:col-span-1 md:row-span-1",
    large: "md:col-span-2 md:row-span-2",
  };

  const accentClasses = {
    gold: "bg-accent/10 text-accent",
    burnt: "bg-[#cc5500]/10 text-[#cc5500]",
  };

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      variants={bentoCardHover}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white p-6 transition-colors hover:border-stone-300",
        sizeClasses[size],
        className
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          "mb-4 flex h-12 w-12 items-center justify-center rounded-xl",
          accentClasses[accentColor]
        )}
      >
        <Icon size={24} strokeWidth={1.5} />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-end">
        <h3 className="mb-2 font-serif text-xl font-medium text-stone-900">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-stone-500">{description}</p>
      </div>

      {/* Decorative gradient on large cards */}
      {size === "large" && (
        <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-gradient-to-br from-accent/5 to-transparent blur-3xl" />
      )}
    </motion.div>
  );
}
