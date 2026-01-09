/* =====================================================
   CONTENIDO DE LA LANDING PAGE
   =====================================================
   Este archivo contiene todo el contenido editable de la página.
   Modifica los textos aquí para personalizar tu landing page.
   ===================================================== */

import type {
  NavItem,
  BentoFeature,
  RoadmapPhase,
  FAQItem,
  PricingFeature,
  TestimonialItem,
  ServiceCategory,
} from "@/types";

/* === CONFIGURACIÓN WHATSAPP === */
export const WHATSAPP_CONFIG = {
  phoneNumber: "573003564184",
  baseUrl: "https://wa.me/573003564184",
  messages: {
    generic: "Hola! Me interesa el Método Honesto de LNA Experience",
    hero: "Hola! Quiero comenzar mi transformación con el Método Honesto",
    planBasico: "Hola! Me interesa el Plan Básico del Método Honesto",
    planPremium: "Hola! Me interesa el Plan Premium del Método Honesto",
    planVIP: "Hola! Me interesa el Plan VIP del Método Honesto",
  },
};

export function getWhatsAppUrl(message: string): string {
  return `${WHATSAPP_CONFIG.baseUrl}?text=${encodeURIComponent(message)}`;
}

/* === CONFIGURACIÓN DEL SITIO === */
export const SITE_CONFIG = {
  name: "LNA Experience",
  tagline: "Transformación real desde tu propia casa",
  description: "Lidera tu Cuerpo: El Método Honesto",
  url: "https://lnaexperience.com",
};

/* === NAVEGACIÓN === */
export const NAV_ITEMS: NavItem[] = [
  { label: "Nosotros", href: "#about" },
  { label: "Servicios", href: "#services" },
  { label: "Testimonios", href: "#testimonials" },
  { label: "Precios", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

/* === HERO SECTION ===
   Para cambiar el video:
   1. Sube tu video a un hosting (Cloudinary, Vercel Blob, etc.)
   2. Reemplaza la URL en videoUrl
   3. Opcionalmente añade una imagen poster para mientras carga
*/
export const HERO_CONTENT = {
  eyebrow: "LIDERA TU CUERPO",
  headlinePart1: "El Método",
  headlinePart2: "Honesto",
  subheadline:
    "No vendemos milagros de 21 días. Te damos las herramientas para construir el hábito y que tú seas la líder de tu propia transformación. Desde tu casa, a tu ritmo.",
  ctaText: "COMIENZA TU TRANSFORMACIÓN",
  ctaHref: "#pricing",
  // Video de placeholder - reemplaza con tu propio video
  videoUrl:
    "https://joinform.com/cdn/shop/videos/c/vp/cd4b52c47b0a4023b70069fa7891cd53/cd4b52c47b0a4023b70069fa7891cd53.HD-1080p-7.2Mbps-29717206.mp4?v=0",
  videoPoster:
    "https://joinform.com/cdn/shop/files/preview_images/cd4b52c47b0a4023b70069fa7891cd53.thumbnail.0000000000_1200x.jpg?v=1716923163",
};

/* === SECCIÓN ABOUT/DIFERENCIAL === */
export const ABOUT_CONTENT = {
  eyebrow: "CONOCE A LAURA",
  headline: "Más Que Un Programa",
  headlineEmphasis: "Es Tu Liderazgo",
  description:
    "Soy Laura Nieto, Trabajadora Social y Especialista en Liderazgo para la Gestión Social. Mi pasión por el fitness nació en mi etapa como patinadora de alto rendimiento. Hoy combino mi formación profesional con mi experiencia deportiva para ayudarte a liderar tu propia transformación. Sin milagros, sin atajos, solo herramientas reales.",
  features: [
    "Disciplina sobre la motivación",
    "Entrenamiento Inteligente: conexión mente-músculo",
    "Nutrición Consciente: sin dietas restrictivas",
    "Descanso Estratégico: recuperación activa",
  ],
  ctaText: "Conoce el Método",
  ctaHref: "#services",
  // Reemplaza con tu propia imagen
  image: "/images/about-placeholder.jpg",
  imageAlt: "Laura Nieto - LNA Experience",
};

/* === SECCIÓN DE SERVICIOS === */
export const SERVICES_CONTENT = {
  eyebrow: "QUÉ INCLUYE",
  headline: "Un Sistema Completo",
  headlineEmphasis: "Para Tu Transformación",
  description:
    "El Método Honesto es un ecosistema híbrido que combina guías, videos y acompañamiento en vivo para que logres resultados reales desde tu casa.",
  categories: [
    {
      id: "service-1",
      label: "Entrenamiento",
      icon: "Dumbbell",
      title: "Guía de Entrenamiento",
      description:
        "PDF de 10 páginas con la metodología completa del Método Honesto, rutinas detalladas y consejos de liderazgo personal.",
      format: "PDF Descargable",
      level: "Todos los niveles",
      features: [
        "Rutinas para 21 días",
        "Ejercicios con peso corporal",
        "Progresión de intensidad",
        "Consejos de técnica y forma",
      ],
    },
    {
      id: "service-2",
      label: "Nutrición",
      icon: "Apple",
      title: "Guía de Nutrición",
      description:
        "Aprende a calcular tus propios requerimientos nutricionales. No más dietas genéricas, aprende a ser autónoma.",
      format: "PDF Descargable",
      level: "Principiante",
      features: [
        "Cálculo de tasa metabólica",
        "Fórmulas de macronutrientes",
        "Requerimientos de proteína",
        "Sin dietas restrictivas",
      ],
    },
    {
      id: "service-3",
      label: "Videos",
      icon: "Play",
      title: "Videos de Técnica",
      description:
        "Contenido audiovisual pregrabado donde te enseño la técnica correcta de cada ejercicio para maximizar resultados.",
      format: "Acceso Digital",
      level: "Autodidacta",
      features: [
        "Demostración de cada ejercicio",
        "Corrección de errores comunes",
        "Conexión mente-músculo",
        "Acceso ilimitado",
      ],
    },
    {
      id: "service-4",
      label: "En Vivo",
      icon: "Users",
      title: "Masterclasses Grupales",
      description:
        "Webinars exclusivos para los inscritos con seguimiento, resolución de dudas y el poder de la comunidad.",
      format: "Sesiones en Vivo",
      level: "Comunidad",
      features: [
        "Sesiones grupales exclusivas",
        "Resolución de dudas en directo",
        "Comunidad de apoyo",
        "Seguimiento de progreso",
      ],
    },
  ] as ServiceCategory[],
};

/* === FEATURES/BENTO GRID === */
export const BENTO_FEATURES: BentoFeature[] = [
  {
    id: "feature-1",
    title: "Enfoque de Liderazgo",
    description:
      "Lidera tu proceso de transformación física como un reflejo de tu liderazgo personal. Tú tienes el control.",
    icon: "Crown",
    size: "large",
    accentColor: "gold",
  },
  {
    id: "feature-2",
    title: "Gestión de la Frustración",
    description:
      "Herramientas de trabajo social para manejar cuando los resultados visuales tardan en aparecer.",
    icon: "Heart",
    size: "medium",
  },
  {
    id: "feature-3",
    title: "Autonomía Total",
    description: "Aprende a calcular tus propios datos nutricionales para que no dependas de nadie.",
    icon: "Calculator",
    size: "medium",
  },
  {
    id: "feature-4",
    title: "Entrena Desde Casa",
    description:
      "Sin gimnasio, sin excusas. Solo necesitas tu cuerpo y elementos mínimos como bandas o un mat.",
    icon: "Home",
    size: "small",
    accentColor: "burnt",
  },
];

/* === ROADMAP/PROCESO === */
export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 1,
    title: "Conexión",
    subtitle: "Adaptación y técnica básica",
    duration: "Días 1-7",
    features: [
      "Lunes: Tren inferior (Cuádriceps)",
      "Martes: Tren superior + Core",
      "Miércoles: Tren inferior (Glúteos e Isquios)",
      "Jueves: Descanso activo",
      "Viernes: Tren superior (Hombro, bíceps, tríceps)",
      "Sábado: Full Body",
      "Domingo: Descanso total",
    ],
  },
  {
    phase: 2,
    title: "Intensificación",
    subtitle: "Aumento de carga y control",
    duration: "Días 8-14",
    features: [
      "Mayor volumen de repeticiones",
      "Conexión mente-músculo avanzada",
      "Control del movimiento",
      "Ajuste de intensidad progresiva",
    ],
  },
  {
    phase: 3,
    title: "Consolidación",
    subtitle: "Máxima exigencia, hábito formado",
    duration: "Días 15-21",
    features: [
      "Máxima intensidad de entrenamiento",
      "El ejercicio es parte de tu rutina",
      "Autonomía en tu proceso",
      "Base sólida para continuar",
    ],
  },
];

/* === TESTIMONIOS === */
export const TESTIMONIALS_CONTENT = {
  eyebrow: "HISTORIAS DE TRANSFORMACIÓN",
  headline: "Mujeres Que Lideran",
  headlineEmphasis: "Su Cuerpo",
  items: [
    {
      quote:
        "Sin tiempo para el gimnasio, pensé que era imposible. El Método Honesto me demostró que desde casa puedo lograr resultados reales.",
      author: "Carolina Méndez",
      role: "Madre y profesional",
    },
    {
      quote:
        "Lo que más valoro es que aprendí a calcular mis propios macros. Ya no dependo de dietas genéricas, soy autónoma en mi alimentación.",
      author: "Valentina Ruiz",
      role: "Emprendedora",
    },
    {
      quote:
        "La disciplina sobre la motivación fue un cambio de mentalidad. Ahora entreno aunque no tenga ganas, y los resultados hablan solos.",
      author: "Mariana Torres",
      role: "Ejecutiva",
    },
    {
      quote:
        "Las masterclasses grupales son increíbles. Sentir que no estás sola en el proceso hace toda la diferencia.",
      author: "Andrea López",
      role: "Freelancer",
    },
  ] as TestimonialItem[],
};

/* === PRECIOS === */
export const PRICING_CONTENT = {
  eyebrow: "INVERSIÓN",
  headline: "Elige Tu Plan",
  headlineEmphasis: "Perfecto",
  subtitle: "Menos que una mensualidad de gimnasio, resultados desde tu casa",
  plans: [
    {
      name: "Básico",
      price: 27,
      currency: "USD",
      period: "único",
      description: "Todo lo esencial para empezar",
      features: [
        { text: "Guía de Entrenamiento (PDF)", included: true },
        { text: "Guía de Nutrición (PDF)", included: true },
        { text: "Acceso a comunidad", included: true },
        { text: "Soporte por email", included: true },
        { text: "Videos de técnica", included: false },
        { text: "Masterclasses en vivo", included: false },
      ] as PricingFeature[],
      ctaText: "COMENZAR AHORA",
      ctaHref: "#",
      highlighted: false,
    },
    {
      name: "Premium",
      price: 47,
      currency: "USD",
      period: "único",
      description: "La opción más completa",
      features: [
        { text: "Todo del plan Básico", included: true },
        { text: "Videos de técnica de ejercicios", included: true },
        { text: "Acceso a 1 masterclass en vivo", included: true },
        { text: "Calculadora de macros interactiva", included: true },
        { text: "Soporte prioritario", included: true },
        { text: "Seguimiento personalizado", included: false },
      ] as PricingFeature[],
      ctaText: "ELEGIR PREMIUM",
      ctaHref: "#",
      highlighted: true,
    },
    {
      name: "VIP",
      price: 97,
      currency: "USD",
      period: "único",
      description: "Acompañamiento total con Laura",
      features: [
        { text: "Todo del plan Premium", included: true },
        { text: "Masterclasses ilimitadas", included: true },
        { text: "Seguimiento personalizado", included: true },
        { text: "Acceso directo a Laura", included: true },
        { text: "Revisión de progreso", included: true },
        { text: "Soporte prioritario WhatsApp", included: true },
      ] as PricingFeature[],
      ctaText: "QUIERO VIP",
      ctaHref: "#",
      highlighted: false,
    },
  ],
  guarantee: "Garantía de satisfacción de 7 días",
};

/* === PREGUNTAS FRECUENTES === */
export const FAQ_CONTENT = {
  eyebrow: "PREGUNTAS FRECUENTES",
  headline: "¿Tienes Dudas?",
  headlineEmphasis: "Te Ayudamos",
  items: [
    {
      question: "¿Necesito equipo de gimnasio?",
      answer:
        "No. El Método Honesto está diseñado para entrenar desde casa con peso corporal o elementos mínimos como bandas de resistencia o un mat. No necesitas invertir en equipamiento costoso.",
    },
    {
      question: "¿Qué incluye el programa?",
      answer:
        "Dependiendo del plan que elijas: Guía de Entrenamiento (PDF de 10 páginas), Guía de Nutrición con fórmulas para calcular tus macros, videos de técnica de ejercicios y acceso a masterclasses grupales en vivo.",
    },
    {
      question: "¿Cómo funciona el desafío de 21 días?",
      answer:
        "El programa se divide en 3 fases de 7 días cada una: Fase 1 de conexión mente-músculo, Fase 2 de intensificación, y Fase 3 de consolidación del hábito. Cada semana incluye rutinas específicas para diferentes grupos musculares.",
    },
    {
      question: "¿Es para principiantes?",
      answer:
        "Sí. El programa está diseñado para adaptarse a todos los niveles. Los ejercicios incluyen variaciones y progresiones para que puedas empezar desde donde estés y avanzar a tu ritmo.",
    },
    {
      question: "¿Qué hace diferente al Método Honesto?",
      answer:
        "No vendemos milagros de 21 días. Nuestro enfoque combina entrenamiento físico con herramientas de liderazgo personal y gestión emocional. Además, te enseñamos a ser autónoma calculando tus propios requerimientos nutricionales.",
    },
    {
      question: "¿Incluye plan de alimentación?",
      answer:
        "Incluye una guía de nutrición consciente donde aprendes a calcular tu tasa metabólica y requerimientos de proteína/calorías. No es una dieta restrictiva, sino las herramientas para que tomes tus propias decisiones informadas.",
    },
  ] as FAQItem[],
  contactEmail: "hola@lnaexperience.com",
};

/* === FOOTER === */
export const FOOTER_CONTENT = {
  copyright: `© ${new Date().getFullYear()} LNA Experience. Todos los derechos reservados.`,
  tagline: "Transformación real desde tu propia casa.",
  legal: [
    { label: "Términos y Condiciones", href: "/terminos" },
    { label: "Política de Privacidad", href: "/privacidad" },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com/lnaexperience", icon: "Instagram" },
    { label: "TikTok", href: "https://tiktok.com/@lnaexperience", icon: "Music2" },
    { label: "YouTube", href: "https://youtube.com/@lnaexperience", icon: "Youtube" },
  ],
};

/* === LEGACY EXPORTS (para compatibilidad) === */
export const DIFERENCIAL_CONTENT = ABOUT_CONTENT;
