import type { Metadata, Viewport } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F6F3EE",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://lnaexperience.com"),
  title: {
    default: "LNA Experience: Lidera tu Cuerpo | Laura Nieto",
    template: "%s | LNA Experience",
  },
  description:
    "Transforma tu relación con el fitness. Método Honesto de Laura Nieto: disciplina sobre motivación. Guías PDF, videos exclusivos y masterclasses por solo $27 USD.",
  keywords: [
    "fitness femenino",
    "Laura Nieto",
    "método honesto",
    "disciplina fitness",
    "transformación corporal",
    "entrenamiento mujeres",
    "guías fitness PDF",
    "masterclass fitness",
  ],
  authors: [{ name: "Laura Nieto", url: "https://lnaexperience.com" }],
  creator: "Laura Nieto",
  publisher: "LNA Experience",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://lnaexperience.com",
    siteName: "LNA Experience",
    title: "LNA Experience: Lidera tu Cuerpo",
    description:
      "Método Honesto de Laura Nieto. Disciplina sobre motivación. Transforma tu relación con el fitness.",
    images: [
      {
        url: "/imagenes/og-image.png",
        width: 1200,
        height: 630,
        alt: "LNA Experience - Lidera tu Cuerpo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LNA Experience: Lidera tu Cuerpo",
    description:
      "Método Honesto de Laura Nieto. Disciplina sobre motivación.",
    images: ["/imagenes/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://lnaexperience.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${montserrat.variable} font-sans antialiased`}
      >
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
