"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram, Linkedin, Youtube } from "lucide-react";
import Image from "next/image";
import { FOOTER_CONTENT, SITE_CONFIG } from "@/lib/constants";

const iconMap = {
  Instagram,
  Linkedin,
  Youtube,
};

export function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer ref={ref} className="bg-brand-espresso">
      {/* CTA Section with Background Image */}
      <div className="relative border-b border-white/10">
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/imagenes/cta-transformation.png"
            alt="Transformación"
            fill
            className="object-cover opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso via-brand-espresso/80 to-brand-espresso/60" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <h2 
              className="mb-4 font-serif text-3xl font-light md:text-4xl lg:text-5xl"
              style={{ color: '#FFFFFF' }}
            >
              ¿Lista para comenzar tu transformación?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-white/70">
              {FOOTER_CONTENT.tagline}
            </p>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-full bg-brand-burgundy px-8 py-4 text-sm font-medium uppercase tracking-wider text-white shadow-glow transition-all hover:bg-[var(--brand-burgundy-dark)] hover:shadow-lg"
            >
              Ver Planes
            </a>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#" className="mb-4 inline-block font-serif text-2xl text-white">
              {SITE_CONFIG.name}
            </a>
            <p className="mb-6 max-w-md text-white/50">
              {SITE_CONFIG.description}
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {FOOTER_CONTENT.social.map((social) => {
                const Icon = iconMap[social.icon as keyof typeof iconMap];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-white/30 hover:text-white"
                    aria-label={social.label}
                  >
                    {Icon && <Icon size={18} />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-white">
              Navegación
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-white/50 transition-colors hover:text-white">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#services" className="text-white/50 transition-colors hover:text-white">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-white/50 transition-colors hover:text-white">
                  Testimonios
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-white/50 transition-colors hover:text-white">
                  Precios
                </a>
              </li>
              <li>
                <a href="#faq" className="text-white/50 transition-colors hover:text-white">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="space-y-3">
              {FOOTER_CONTENT.legal.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/50 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-white/40">{FOOTER_CONTENT.copyright}</p>
          <p className="text-sm text-white/40">
            Hecho con cuidado y dedicación
          </p>
        </div>
      </div>
    </footer>
  );
}
