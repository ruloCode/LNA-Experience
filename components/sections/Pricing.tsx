"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check, X, Shield, Zap, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PRICING_CONTENT, WHATSAPP_CONFIG, getWhatsAppUrl } from "@/lib/constants";
import { cn } from "@/lib/utils";

function getWhatsAppUrlForPlan(planName: string): string {
  const messages: Record<string, string> = {
    "Básico": WHATSAPP_CONFIG.messages.planBasico,
    "Premium": WHATSAPP_CONFIG.messages.planPremium,
    "VIP": WHATSAPP_CONFIG.messages.planVIP,
  };
  return getWhatsAppUrl(messages[planName] || WHATSAPP_CONFIG.messages.generic);
}

export function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pricing" className="section-padding bg-background" ref={ref}>
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center lg:mb-20"
        >
          <span className="mb-6 inline-block text-xs font-medium uppercase tracking-[0.25em] text-brand-burgundy">
            {PRICING_CONTENT.eyebrow}
          </span>
          <h2 className="mb-6 font-serif text-3xl font-light text-brand-espresso md:text-4xl lg:text-5xl">
            {PRICING_CONTENT.headline}{" "}
            <em className="italic text-brand-taupe">{PRICING_CONTENT.headlineEmphasis}</em>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-brand-taupe">
            {PRICING_CONTENT.subtitle}
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {PRICING_CONTENT.plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={cn(
                "relative overflow-hidden rounded-2xl p-8",
                plan.highlighted
                  ? "border-2 border-brand-burgundy bg-white shadow-elevated"
                  : "border border-neutral-200 bg-white"
              )}
            >
              {/* Popular Badge */}
              {plan.highlighted && (
                <div className="absolute -right-12 top-6 rotate-45 bg-brand-burgundy px-12 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                  Popular
                </div>
              )}

              {/* Plan Name */}
              <div className="mb-6">
                <h3 className="mb-2 font-serif text-2xl text-brand-espresso">{plan.name}</h3>
                <p className="text-sm text-brand-taupe">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-semibold text-brand-espresso md:text-5xl">
                    ${plan.price}
                  </span>
                  <span className="text-brand-taupe">{plan.currency}</span>
                </div>
                <p className="mt-1 text-sm text-brand-taupe/60">Pago {plan.period}</p>
              </div>

              {/* Features */}
              <ul className="mb-8 space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                        feature.included
                          ? "bg-brand-burgundy/10 text-brand-burgundy"
                          : "bg-neutral-100 text-neutral-400"
                      )}
                    >
                      {feature.included ? (
                        <Check size={12} strokeWidth={3} />
                      ) : (
                        <X size={12} strokeWidth={3} />
                      )}
                    </span>
                    <span
                      className={cn(
                        "text-sm",
                        feature.included ? "text-brand-espresso/80" : "text-brand-taupe/50"
                      )}
                    >
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                href={getWhatsAppUrlForPlan(plan.name)}
                size="md"
                variant={plan.highlighted ? "primary" : "secondary"}
                className="w-full"
              >
                {plan.ctaText}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-12 flex items-center justify-center gap-2"
        >
          <Shield size={18} className="text-brand-burgundy" />
          <span className="text-sm text-brand-taupe">{PRICING_CONTENT.guarantee}</span>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-8 border-t border-neutral-200 pt-10"
        >
          <div className="flex items-center gap-2 text-sm text-brand-taupe">
            <Shield size={16} className="text-brand-burgundy" />
            <span>Pago 100% seguro</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-brand-taupe">
            <Zap size={16} className="text-brand-burgundy" />
            <span>Acceso inmediato</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-brand-taupe">
            <Clock size={16} className="text-brand-burgundy" />
            <span>Soporte dedicado</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
