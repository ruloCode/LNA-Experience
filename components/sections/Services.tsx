"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Sparkles, Target, BookOpen, Users, ChevronRight } from "lucide-react";
import Image from "next/image";
import { SERVICES_CONTENT } from "@/lib/constants";

const serviceImages = [
  "/imagenes/service-training.png",
  "/imagenes/service-nutrition.png",
  "/imagenes/service-videos.png",
  "/imagenes/service-masterclass.png",
];

const iconMap = {
  Sparkles,
  Target,
  BookOpen,
  Users,
};

export function Services() {
  const [activeCategory, setActiveCategory] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const categories = SERVICES_CONTENT.categories;
  const activeService = categories[activeCategory];

  return (
    <section
      id="services"
      ref={ref}
      className="section-padding relative overflow-hidden bg-background-alt"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center lg:mb-20"
        >
          <span className="mb-6 inline-block text-xs font-medium uppercase tracking-[0.25em] text-brand-burgundy">
            {SERVICES_CONTENT.eyebrow}
          </span>
          <h2 className="mb-6 font-serif text-3xl font-light text-brand-espresso md:text-4xl lg:text-5xl">
            {SERVICES_CONTENT.headline}{" "}
            <em className="italic text-brand-taupe">{SERVICES_CONTENT.headlineEmphasis}</em>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-brand-taupe">
            {SERVICES_CONTENT.description}
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12 lg:mb-16"
        >
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {categories.map((category, index) => {
              const Icon = iconMap[category.icon as keyof typeof iconMap];
              const isActive = index === activeCategory;

              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(index)}
                  className={`group relative flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 md:px-7 md:py-3.5 ${
                    isActive
                      ? "bg-brand-espresso text-white shadow-medium"
                      : "bg-brand-cream text-brand-taupe hover:bg-neutral-200 hover:text-brand-espresso"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {Icon && (
                      <Icon
                        size={18}
                        className={isActive ? "text-brand-burgundy" : "text-brand-taupe/60"}
                        strokeWidth={1.5}
                      />
                    )}
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Service Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden rounded-3xl bg-brand-cream shadow-soft"
            >
              <div className="grid lg:grid-cols-2">
                {/* Visual Side */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-neutral-200 to-neutral-100 lg:aspect-auto lg:min-h-[500px]">
                  <Image
                    src={serviceImages[activeCategory]}
                    alt={activeService.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Overlay with format badge */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <span className="rounded-full bg-brand-espresso px-5 py-2 text-xs font-medium uppercase tracking-wider text-white shadow-medium">
                      {activeService.format}
                    </span>
                  </div>
                </div>

                {/* Content Side */}
                <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
                  <span className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-brand-burgundy">
                    {activeService.label}
                  </span>

                  <h3 className="mb-5 font-serif text-2xl font-light text-brand-espresso md:text-3xl lg:text-4xl">
                    {activeService.title}
                  </h3>

                  <p className="mb-8 leading-relaxed text-brand-taupe">
                    {activeService.description}
                  </p>

                  {/* Features */}
                  <ul className="mb-10 space-y-4">
                    {activeService.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <ChevronRight size={18} className="mt-0.5 shrink-0 text-brand-burgundy" />
                        <span className="text-brand-espresso/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-6 border-t border-neutral-200 pt-8">
                    <div>
                      <span className="block text-[10px] font-medium uppercase tracking-wider text-brand-taupe/60">
                        Formato
                      </span>
                      <span className="text-sm font-medium text-brand-espresso">
                        {activeService.format}
                      </span>
                    </div>
                    <div className="h-8 w-px bg-neutral-200" />
                    <div>
                      <span className="block text-[10px] font-medium uppercase tracking-wider text-brand-taupe/60">
                        Nivel
                      </span>
                      <span className="text-sm font-medium text-brand-espresso">
                        {activeService.level}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
