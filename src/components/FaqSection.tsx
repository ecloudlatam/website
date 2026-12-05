import React from "react";
import { ChevronDown } from "lucide-react";

export const faqItems = [
  {
    question: "¿Qué tipo de software desarrolla Ecloudlab?",
    answer:
      "Desarrollamos software a medida de principio a fin: aplicaciones web con Next.js y React, plataformas SaaS multiusuario, APIs en la nube, sistemas de gestión e inventario, automatización de procesos y agentes de inteligencia artificial autónomos.",
  },
  {
    question: "¿Cómo funcionan los agentes de IA y bots para empresas?",
    answer:
      "Diseñamos agentes con estado usando LangGraph y modelos como Google Gemini, OpenAI o Anthropic Claude. Se conectan de forma segura a tus bases de datos, APIs o canales como Telegram para atender consultas, categorizar información y automatizar tareas operativas.",
  },
  {
    question: "¿Trabajan con clientes en Ecuador y Latinoamérica?",
    answer:
      "Sí. Ecloudlab trabaja con empresas, startups y emprendedores en Ecuador, toda Latinoamérica y proyectos internacionales de forma remota, adaptando integraciones locales como facturación electrónica SRI, pasarelas de pago y flujos empresariales.",
  },
  {
    question: "¿Qué incluye Fact Ecloudlab para facturación electrónica SRI e IA?",
    answer:
      "Fact Ecloudlab permite emitir facturas electrónicas autorizadas por el SRI en segundos desde WhatsApp y Telegram (por voz o texto) bajo un modelo de pago por uso sin mensualidades (desde USD 0,15 por factura, con consulta al Registro Civil). Además, incluye un simulador de llamadas con IA para entrenar equipos de ventas y módulos opcionales de generación de imágenes con tu marca, chat de voz, proformas y reportes.",
  },
  {
    question: "¿Cómo puedo cotizar un proyecto de software o automatización?",
    answer:
      "Puedes escribirnos directamente a ecloudlatam@gmail.com contándonos tu idea, objetivos y alcance estimado. Evaluamos la arquitectura técnica ideal y te enviamos una propuesta clara de tiempos y costos.",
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
            Respuestas sobre Software e IA
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 max-w-xl">
            Información clave sobre nuestros servicios de desarrollo a medida, agentes de IA y facturación electrónica SRI.
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item) => (
            <details
              key={item.question}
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
