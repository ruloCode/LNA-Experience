"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { NAV_ITEMS, SITE_CONFIG, WHATSAPP_CONFIG, getWhatsAppUrl } from "@/lib/constants";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const whatsappUrl = getWhatsAppUrl(WHATSAPP_CONFIG.messages.generic);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-brand-cream/95 shadow-soft backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:h-24 lg:px-8">
          {/* Logo */}
          <a
            href="#"
            className={cn(
              "font-serif text-2xl font-normal tracking-tight transition-colors duration-300",
              isScrolled ? "text-brand-espresso" : "text-white"
            )}
          >
            {SITE_CONFIG.name}
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-10 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors duration-300",
                  isScrolled
                    ? "text-brand-taupe hover:text-brand-espresso"
                    : "text-white/70 hover:text-white"
                )}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button
              href={whatsappUrl}
              size="sm"
              variant={isScrolled ? "primary" : "outline"}
            >
              Comenzar
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden",
              isScrolled
                ? "text-brand-espresso hover:bg-neutral-100"
                : "text-white hover:bg-white/10"
            )}
            aria-label="Abrir menú"
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-50 bg-brand-espresso/30 backdrop-blur-sm lg:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed bottom-0 right-0 top-0 z-50 w-full max-w-md bg-brand-cream shadow-elevated lg:hidden"
            >
              <div className="flex h-full flex-col">
                {/* Header */}
                <div className="flex h-20 items-center justify-between px-6">
                  <span className="font-serif text-2xl text-brand-espresso">
                    {SITE_CONFIG.name}
                  </span>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-brand-espresso transition-colors hover:bg-neutral-200"
                    aria-label="Cerrar menú"
                  >
                    <X size={24} strokeWidth={1.5} />
                  </button>
                </div>

                {/* Divider */}
                <div className="mx-6 h-px bg-border" />

                {/* Navigation */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
                    },
                  }}
                  className="flex flex-1 flex-col justify-center gap-1 px-6"
                >
                  {NAV_ITEMS.map((item) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      variants={{
                        hidden: { opacity: 0, x: 20 },
                        visible: { opacity: 1, x: 0 },
                      }}
                      onClick={() => setIsMenuOpen(false)}
                      className="py-4 font-serif text-3xl text-brand-espresso transition-colors hover:text-brand-burgundy"
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </motion.div>

                {/* CTA */}
                <div className="p-6">
                  <Button
                    href={whatsappUrl}
                    size="lg"
                    className="w-full"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Comenzar Ahora
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
