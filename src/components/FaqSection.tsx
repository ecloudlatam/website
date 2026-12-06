import React from "react";
import { ChevronDown } from "lucide-react";

export const faqItems = [
  {
    question: "¿Qué tipo de software a medida desarrolla Ecloudlab?",
    answer:
      "Ecloudlab desarrolla software a medida de principio a fin para empresas, startups y comercios en Ecuador y Latinoamérica. Construimos aplicaciones web full-stack con Next.js, React, TypeScript y Laravel, plataformas SaaS multiusuario, APIs en la nube con FastAPI o Node.js, sistemas de gestión e inventario, automatización de procesos y agentes de inteligencia artificial autónomos listos para producción.",
  },
  {
    question: "¿Cómo funcionan los agentes de IA y bots empresariales que implementan?",
    answer:
      "Diseñamos agentes de IA con estado usando LangGraph y modelos de frontera como Google Gemini, OpenAI o Anthropic Claude. A diferencia de un chatbot genérico, cada agente se integra de forma segura a tus bases de datos, ERPs, APIs internas o canales como WhatsApp y Telegram para consultar inventario, validar clientes, categorizar gastos, generar reportes y ejecutar acciones operativas con confirmación humana.",
  },
  {
    question: "¿Trabajan con clientes en Ecuador y toda Latinoamérica?",
    answer:
      "Sí. Ecloudlab opera desde Ecuador y trabaja de forma 100% remota con empresas, startups y emprendedores en Ecuador, Colombia, México, Perú, España y Estados Unidos. Adaptamos cada arquitectura a normativas e integraciones locales como facturación electrónica ante el SRI, validación de cédulas en el Registro Civil, pasarelas de pago regionales y flujos comerciales en WhatsApp o Telegram.",
  },
  {
    question: "¿Qué incluye Fact Ecloudlab para facturación electrónica SRI e IA?",
    answer:
      "Fact Ecloudlab (fact.ecloudlab.com) es nuestra plataforma en producción para emitir facturas electrónicas autorizadas por el SRI en segundos desde WhatsApp y Telegram, por texto o notas de voz. Opera bajo pago por uso sin mensualidades (desde USD 0,15 por factura, incluyendo consulta al Registro Civil y descuento automático de stock) e integra un simulador de llamadas con IA desde USD 0,20 por minuto para entrenar equipos de ventas.",
  },
  {
    question: "¿Cómo puedo cotizar un proyecto de software o automatización con Ecloudlab?",
    answer:
      "Puedes escribirnos directamente a ecloudlatam@gmail.com contándonos el problema que buscas resolver, tus usuarios objetivo y las integraciones necesarias (por ejemplo, ERP, WhatsApp, SRI o APIs externas). Revisamos la viabilidad técnica, definimos la arquitectura recomendada en la nube y te enviamos una propuesta clara con alcance, fases de entrega, tiempos estimados y presupuesto sin compromiso.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="py-20 border-t border-neutral-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-2">
            Preguntas Frecuentes
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-3">
            ¿Preguntas frecuentes sobre desarrollo de software e IA en Ecloudlab?
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 max-w-xl">
            Respuestas directas sobre nuestros servicios de desarrollo a medida, agentes de IA y{" "}
            <a
              href="https://fact.ecloudlab.com/"
              target="_blank"
              rel="noopener"
              className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900"
            >
              Fact Ecloudlab
            </a>
            .
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, index) => (
            <details
              key={item.question}
              open={index === 0}
              className="group rounded-2xl border border-neutral-200 bg-white px-6 py-5 open:border-neutral-400 transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-sm sm:text-base font-semibold text-neutral-900">
                <span>{item.question}</span>
                <ChevronDown className="w-4 h-4 text-neutral-400 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-neutral-500 leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
