"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BentoCard } from "@/components/ui/BentoCard";
import { BENTO_FEATURES } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animations";

export function BentoGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="bg-white py-24 md:py-32" ref={ref}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.15em] text-accent">
            Qué Incluye
          </span>
          <h2 className="mb-4 font-serif text-3xl font-medium text-stone-900 md:text-4xl">
            Todo lo que necesitas para liderar tu transformación
          </h2>
          <p className="text-lg text-stone-500">
            Un programa completo diseñado para llevarte del punto A al punto B
            con claridad y propósito.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {BENTO_FEATURES.map((feature) => (
            <motion.div
              key={feature.id}
              variants={staggerItem}
              className={
                feature.size === "large"
                  ? "md:col-span-2 md:row-span-2"
                  : feature.size === "medium"
                  ? "md:col-span-1"
                  : ""
              }
            >
              <BentoCard
                {...feature}
                className={feature.size === "large" ? "min-h-[300px]" : ""}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
