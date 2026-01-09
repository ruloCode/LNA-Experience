"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { FAQ_CONTENT } from "@/lib/constants";
import { Mail } from "lucide-react";

export function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" className="section-padding bg-background-alt" ref={ref}>
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="mb-6 inline-block text-xs font-medium uppercase tracking-[0.25em] text-brand-burgundy">
            {FAQ_CONTENT.eyebrow}
          </span>
          <h2 className="mb-4 font-serif text-3xl font-light text-brand-espresso md:text-4xl lg:text-5xl">
            {FAQ_CONTENT.headline}{" "}
            <em className="italic text-brand-taupe">{FAQ_CONTENT.headlineEmphasis}</em>
          </h2>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-2xl border border-neutral-200 bg-brand-cream p-6 shadow-soft md:p-8"
        >
          <Accordion items={FAQ_CONTENT.items} />
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="mb-4 text-brand-taupe">
            ¿Tienes más preguntas? Estamos aquí para ayudarte.
          </p>
          <a
            href={`mailto:${FAQ_CONTENT.contactEmail}`}
            className="inline-flex items-center gap-2 font-medium text-brand-burgundy transition-colors hover:text-brand-espresso"
          >
            <Mail size={18} />
            <span>{FAQ_CONTENT.contactEmail}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
