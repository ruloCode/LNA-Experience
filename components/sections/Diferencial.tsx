"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";
import Image from "next/image";
import { ABOUT_CONTENT } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function Diferencial() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 xl:gap-32">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative order-2 lg:order-1"
          >
            {/* Image Container */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-200">
              <Image
                src="/imagenes/laura-nieto.jpg"
                alt="Laura Nieto - Fundadora de LNA Experience"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-2xl border border-brand-taupe/20" />
            <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-2xl bg-brand-burgundy/5" />
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="order-1 flex flex-col justify-center lg:order-2"
          >
            {/* Eyebrow */}
            <span className="mb-6 text-xs font-medium uppercase tracking-[0.25em] text-brand-burgundy">
              {ABOUT_CONTENT.eyebrow}
            </span>

            {/* Headline */}
            <h2 className="mb-6 font-serif text-3xl font-light leading-tight text-brand-espresso md:text-4xl lg:text-5xl">
              {ABOUT_CONTENT.headline}
              <br />
              <em className="italic text-brand-taupe">{ABOUT_CONTENT.headlineEmphasis}</em>
            </h2>

            {/* Description */}
            <p className="mb-10 text-lg leading-relaxed text-brand-taupe">
              {ABOUT_CONTENT.description}
            </p>

            {/* Features List */}
            <ul className="mb-10 space-y-4">
              {ABOUT_CONTENT.features.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-burgundy/10 text-brand-burgundy">
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                  <span className="text-brand-espresso/80">{feature}</span>
                </motion.li>
              ))}
            </ul>

            {/* CTA */}
            <div>
              <Button href={ABOUT_CONTENT.ctaHref} variant="secondary" size="md">
                {ABOUT_CONTENT.ctaText}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
