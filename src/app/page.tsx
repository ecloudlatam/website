import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { PhilosophyStack } from "@/components/PhilosophyStack";
import { CreatorSpotlight } from "@/components/CreatorSpotlight";
import { FaqSection, faqItems } from "@/components/FaqSection";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";

export default function Home() {
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "Fact Ecloudlab",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web / Telegram",
        url: "https://fact.ecloudlab.com/",
        author: {
          "@id": "https://ecloudlab.com/#organization",
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        description:
          "Plataforma de facturación electrónica SRI en segundos por WhatsApp y Telegram (voz o texto) y simulador de llamadas con IA para equipos de ventas. Sin mensualidades, pago por uso.",
      },
      {
        "@type": "SoftwareApplication",
        name: "Nexus Bank Agent",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Cloud / Telegram",
        url: "https://nexus-bank.ecloudlab.com/",
        author: {
          "@id": "https://ecloudlab.com/#organization",
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        description:
          "Copiloto bancario autónomo multiusuario en Telegram con Google Cloud Pub/Sub, LangGraph y Gemini.",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProjectsGrid />
        <ServicesSection />
        <PhilosophyStack />
        <CreatorSpotlight />
        <FaqSection />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}

