"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HERO_CONTENT, WHATSAPP_CONFIG, getWhatsAppUrl } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="video-background"
          poster={HERO_CONTENT.videoPoster}
        >
          <source src={HERO_CONTENT.videoUrl} type="video/mp4" />
        </video>

        {/* Dark Gradient Overlay */}
        <div className="video-overlay" />

        {/* Vignette Effect */}
        <div className="video-vignette" />

        {/* Subtle grain texture */}
        <div
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Decorative Element */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="mx-auto mb-8 h-px w-20 bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />

        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6 inline-block text-xs font-medium uppercase tracking-[0.35em] text-white/70"
        >
          {HERO_CONTENT.eyebrow}
        </motion.span>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mb-6 font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-6xl lg:text-7xl xl:text-8xl"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5), 0 0 40px rgba(0,0,0,0.3)' }}
        >
          <span style={{ color: '#FFFFFF' }}>{HERO_CONTENT.headlinePart1}</span>
          <br />
          <em className="italic text-white/90">{HERO_CONTENT.headlinePart2}</em>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mx-auto mb-12 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg"
        >
          {HERO_CONTENT.subheadline}
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <Button href={getWhatsAppUrl(WHATSAPP_CONFIG.messages.hero)} size="lg" variant="primary">
            {HERO_CONTENT.ctaText}
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 md:bottom-12"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="group flex flex-col items-center gap-3 text-white/40 transition-colors duration-300 hover:text-white/70"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.3em]">
            Descubre
          </span>
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-white/0 transition-colors group-hover:bg-white/5" />
            <ChevronDown size={20} strokeWidth={1} />
          </div>
        </motion.a>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute inset-x-0 bottom-0 z-[5] h-32 bg-gradient-to-t from-brand-cream to-transparent" />
    </section>
  );
}
