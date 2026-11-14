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
        "@type": "SoftwareApplication",
        name: "Nexus Shop",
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
          "Plataforma de catálogo de productos y servicios, control de inventario y facturación electrónica SRI en Ecuador con bot de Telegram e IA.",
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
        <ServicesSection />
        <ProjectsGrid />
        <PhilosophyStack />
        <CreatorSpotlight />
        <FaqSection />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}

