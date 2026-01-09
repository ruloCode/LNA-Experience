"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";
import { TESTIMONIALS_CONTENT } from "@/lib/constants";

const testimonialAvatars = [
  "/imagenes/testimonial-carolina.png",
  "/imagenes/testimonial-valentina.png",
  "/imagenes/testimonial-ana.png",
  "/imagenes/testimonial-maria.png",
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = TESTIMONIALS_CONTENT.items;

  const nextTestimonial = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prevTestimonial = useCallback(() => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, [testimonials.length]);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(nextTestimonial, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextTestimonial]);

  const handleInteraction = () => {
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 15000);
  };

  return (
    <section
      id="testimonials"
      ref={ref}
      className="section-padding relative overflow-hidden bg-brand-espresso"
    >
      {/* Subtle Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="mb-6 inline-block text-xs font-medium uppercase tracking-[0.25em]" style={{ color: '#D4605C' }}>
            {TESTIMONIALS_CONTENT.eyebrow}
          </span>
          <h2 className="font-serif text-3xl font-light md:text-4xl lg:text-5xl">
            <span style={{ color: '#FFFFFF' }}>{TESTIMONIALS_CONTENT.headline}</span>{" "}
            <em className="italic text-white/60">{TESTIMONIALS_CONTENT.headlineEmphasis}</em>
          </h2>
        </motion.div>

        {/* Quote Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-10 flex justify-center"
        >
          <div className="rounded-full bg-brand-burgundy/20 p-4">
            <Quote size={32} className="text-brand-burgundy" strokeWidth={1} />
          </div>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => {
              prevTestimonial();
              handleInteraction();
            }}
            className="group absolute -left-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/10 bg-white/5 p-3 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10 md:-left-8 lg:-left-16"
            aria-label="Testimonio anterior"
          >
            <ChevronLeft size={20} className="text-white/60 transition-colors group-hover:text-white" />
          </button>

          <button
            onClick={() => {
              nextTestimonial();
              handleInteraction();
            }}
            className="group absolute -right-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/10 bg-white/5 p-3 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10 md:-right-8 lg:-right-16"
            aria-label="Siguiente testimonio"
          >
            <ChevronRight size={20} className="text-white/60 transition-colors group-hover:text-white" />
          </button>

          {/* Content */}
          <div className="overflow-hidden px-8 py-6 md:px-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="text-center"
              >
                {/* Quote */}
                <blockquote className="mb-10">
                  <p className="font-serif text-xl leading-relaxed text-white/90 md:text-2xl lg:text-3xl">
                    &ldquo;{testimonials[currentIndex].quote}&rdquo;
                  </p>
                </blockquote>

                {/* Author */}
                <div className="flex flex-col items-center">
                  <div className="relative mb-3 h-16 w-16 overflow-hidden rounded-full ring-2 ring-brand-burgundy/30">
                    <Image
                      src={testimonialAvatars[currentIndex]}
                      alt={testimonials[currentIndex].author}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <cite className="not-italic">
                    <span className="block text-base font-medium text-white">
                      {testimonials[currentIndex].author}
                    </span>
                    {testimonials[currentIndex].role && (
                      <span className="mt-1 block text-sm text-white/50">
                        {testimonials[currentIndex].role}
                      </span>
                    )}
                  </cite>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Dots */}
        <div className="mt-12 flex justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                handleInteraction();
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-10 bg-brand-burgundy"
                  : "w-2 bg-white/20 hover:bg-white/30"
              }`}
              aria-label={`Ir al testimonio ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
