import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Ecloudlab — Software a Medida y Agentes de IA en Ecuador",
    template: "%s — Ecloudlab",
  },
  description:
    "Estudio de desarrollo de software a medida, plataformas SaaS, facturación electrónica SRI y agentes de IA autónomos en Ecuador y LATAM, por Brian Pomaquero.",
  authors: [{ name: "Brian Pomaquero", url: "https://www.brianpomaquero.com/" }],
  creator: "Brian Pomaquero",
  publisher: "Ecloudlab",
  metadataBase: new URL("https://ecloudlab.com"),
  alternates: {
    canonical: "https://ecloudlab.com",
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
  openGraph: {
    type: "website",
    locale: "es_EC",
    url: "https://ecloudlab.com",
    title: "Ecloudlab — Software a Medida y Agentes de IA en Ecuador",
    description:
      "Desarrollo de software a medida, plataformas SaaS, facturación electrónica SRI, automatización cloud y agentes de IA autónomos.",
    siteName: "Ecloudlab",
    images: [
      {
        url: "/og-preview.png",
        width: 1200,
        height: 630,
        alt: "Ecloudlab — Desarrollo de Software a Medida y Soluciones con IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ecloudlab — Software a Medida y Agentes de IA en Ecuador",
    description:
      "Desarrollo de software a medida, plataformas SaaS, facturación electrónica SRI y agentes de IA autónomos.",
    images: ["/og-preview.png"],
    creator: "@edwardrian",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://ecloudlab.com/#website",
        url: "https://ecloudlab.com/",
        name: "Ecloudlab",
        description:
          "Desarrollo de software a medida, ingeniería en la nube y soluciones autónomas con IA por Brian Pomaquero.",
        publisher: {
          "@id": "https://ecloudlab.com/#organization",
        },
        inLanguage: "es",
      },
      {
        "@type": "WebPage",
        "@id": "https://ecloudlab.com/#webpage",
        url: "https://ecloudlab.com/",
        name: "Ecloudlab — Software a Medida y Agentes de IA en Ecuador",
        inLanguage: "es-EC",
        datePublished: "2026-11-12",
        dateModified: "2026-12-05",
        isPartOf: {
          "@id": "https://ecloudlab.com/#website",
        },
        author: {
          "@id": "https://ecloudlab.com/#person",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://ecloudlab.com/#organization",
        name: "Ecloudlab",
        url: "https://ecloudlab.com/",
        logo: "https://ecloudlab.com/apple-icon.png",
        description:
          "Estudio de ingeniería de software y laboratorio de IA enfocado en crear soluciones web, cloud, automatización y agentes autónomos.",
        founder: {
          "@id": "https://ecloudlab.com/#person",
        },
        sameAs: [
          "https://www.brianpomaquero.com/",
          "https://github.com/edwardrian",
          "https://www.linkedin.com/in/pomaqueroquimiz/",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          email: "ecloudlatam@gmail.com",
          contactType: "Soporte y Contacto",
          areaServed: ["EC", "LATAM"],
          availableLanguage: ["es", "en"],
        },
        areaServed: [
          {
            "@type": "Country",
            name: "Ecuador",
          },
          {
            "@type": "Place",
            name: "Latinoamérica",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios de Desarrollo de Software",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Desarrollo de Software a Medida y SaaS",
                description:
                  "Diseño e ingeniería integral de plataformas web, herramientas internas y productos SaaS escalables.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Aplicaciones Web y APIs",
                description:
                  "Aplicaciones full-stack, APIs REST/GraphQL, integraciones con terceros y sistemas web a medida.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Arquitectura Cloud y Automatización",
                description:
                  "Infraestructura serverless en la nube, backends orientados a eventos y automatización de procesos.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Agentes de IA Autónomos y Sistemas LLM",
                description:
                  "Agentes con estado, orquestación con LangGraph y copilotos inteligentes integrados a flujos reales.",
              },
            },
          ],
        },
      },
      {
        "@type": "Person",
        "@id": "https://ecloudlab.com/#person",
        name: "Brian Pomaquero",
        url: "https://www.brianpomaquero.com/",
        jobTitle: "Desarrollador de Software Full-Stack y Arquitecto de Soluciones IA",
        worksFor: {
          "@id": "https://ecloudlab.com/#organization",
        },
        sameAs: [
          "https://www.brianpomaquero.com/",
          "https://github.com/edwardrian",
          "https://www.linkedin.com/in/pomaqueroquimiz/",
        ],
        knowsAbout: [
          "Desarrollo de Software a Medida",
          "Desarrollo Web Full-Stack",
          "Arquitectura Cloud",
          "Diseño e Integración de APIs",
          "Ingeniería SaaS",
          "Automatización de Procesos",
          "Agentes de IA Autónomos",
          "Python",
          "TypeScript",
          "Next.js",
          "LangGraph",
        ],
      },
    ],
  };

  return (
    <html
      lang="es"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
        <div className="flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
