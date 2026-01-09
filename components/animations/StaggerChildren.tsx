"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "@/lib/animations";

interface StaggerChildrenProps {
  children: React.ReactNode;
  className?: string;
  childClassName?: string;
  once?: boolean;
}

export function StaggerChildren({
  children,
  className,
  childClassName,
  once = true,
}: StaggerChildrenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerContainer}
      className={cn(className)}
    >
      {Array.isArray(children) ? (
        children.map((child, index) => (
          <motion.div key={index} variants={staggerItem} className={childClassName}>
            {child}
          </motion.div>
        ))
      ) : (
        <motion.div variants={staggerItem} className={childClassName}>
          {children}
        </motion.div>
      )}
    </motion.div>
  );
}
