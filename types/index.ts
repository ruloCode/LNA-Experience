// Navigation
export interface NavItem {
  label: string;
  href: string;
}

// Hero Section
export interface HeroProps {
  videoSrc?: string;
  fallbackImage?: string;
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaHref: string;
}

// Diferencial Section
export interface DiferencialProps {
  image: string;
  imageAlt: string;
  name: string;
  title: string;
  philosophy: string[];
  credentials: string[];
}

// Bento Grid
export interface BentoFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
  size: "small" | "medium" | "large";
  accentColor?: "gold" | "burnt";
}

export interface BentoGridProps {
  features: BentoFeature[];
}

// Roadmap/Timeline
export interface RoadmapPhase {
  phase: number;
  title: string;
  subtitle: string;
  duration: string;
  features: string[];
}

export interface RoadmapProps {
  phases: RoadmapPhase[];
}

// Pricing
export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingProps {
  price: number;
  currency: string;
  title: string;
  subtitle: string;
  features: PricingFeature[];
  ctaText: string;
  ctaHref: string;
  guarantee?: string;
}

// FAQ
export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQProps {
  title: string;
  subtitle?: string;
  items: FAQItem[];
}

// Button
export interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

// Animation Wrappers
export interface AnimationWrapperProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

// Testimonials
export interface TestimonialItem {
  quote: string;
  author: string;
  role?: string;
}

export interface TestimonialsProps {
  badge: string;
  items: TestimonialItem[];
}

// Services
export interface ServiceCategory {
  id: string;
  label: string;
  icon: string;
  title: string;
  description: string;
  format: string;
  level: string;
  features: string[];
  accentColor?: string;
}

export interface ServicesProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  categories: ServiceCategory[];
}
