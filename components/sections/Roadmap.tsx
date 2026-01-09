"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";
import { ROADMAP_PHASES } from "@/lib/constants";
import { lineGrow, staggerContainer, staggerItem } from "@/lib/animations";

export function Roadmap() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="roadmap" className="bg-stone-100 py-24 md:py-32" ref={ref}>
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.15em] text-accent">
            El Camino
          </span>
          <h2 className="mb-4 font-serif text-3xl font-medium text-stone-900 md:text-4xl">
            21 días que cambiarán tu relación con el fitness
          </h2>
          <p className="mx-auto max-w-xl text-lg text-stone-500">
            Un programa estructurado en 3 fases progresivas para construir
            hábitos duraderos.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={lineGrow}
            className="absolute left-6 top-0 h-full w-0.5 bg-gradient-to-b from-accent via-accent to-stone-300 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Phases */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="space-y-12"
          >
            {ROADMAP_PHASES.map((phase, index) => (
              <motion.div
                key={phase.phase}
                variants={staggerItem}
                className="relative grid gap-6 md:grid-cols-2 md:gap-12"
              >
                {/* Phase Number Circle */}
                <div className="absolute left-6 top-0 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-4 border-stone-100 bg-accent text-lg font-bold text-stone-900 md:left-1/2">
                  {phase.phase}
                </div>

                {/* Content - alternates sides on desktop */}
                <div
                  className={`ml-16 md:ml-0 ${
                    index % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div className="rounded-2xl bg-white p-6 shadow-soft">
                    {/* Duration Badge */}
                    <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-wider text-accent">
                      {phase.duration}
                    </span>

                    {/* Title */}
                    <h3 className="mb-1 font-serif text-2xl font-medium text-stone-900">
                      {phase.title}
                    </h3>

                    {/* Subtitle */}
                    <p className="mb-4 text-stone-500">{phase.subtitle}</p>

                    {/* Features */}
                    <ul
                      className={`space-y-2 ${
                        index % 2 === 0 ? "md:text-left" : ""
                      }`}
                    >
                      {phase.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-start gap-2 text-sm text-stone-600"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                            <Check size={10} strokeWidth={3} />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Empty column for alternating layout */}
                {index % 2 === 0 && <div className="hidden md:block" />}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
