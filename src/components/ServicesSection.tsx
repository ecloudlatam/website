import React from "react";
import { Code2, Bot, CloudCog, ReceiptText } from "lucide-react";

const services = [
  {
    icon: Code2,
    tag: "WEB & SAAS",
    title: "Desarrollo Web y Plataformas SaaS",
    description:
      "Diseño y desarrollo de software a medida, aplicaciones web full-stack, paneles administrativos y productos SaaS escalables con Next.js, React, TypeScript y Python.",
    keywords: ["Next.js", "Plataformas SaaS", "Software a Medida"],
  },
  {
    icon: Bot,
    tag: "IA AUTÓNOMA",
    title: "Agentes de IA y Bots Empresariales",
    description:
      "Creación de agentes autónomos, copilotos inteligentes y bots en Telegram o Web con LangGraph, Google Gemini, OpenAI y Claude conectados a tus sistemas reales.",
    keywords: ["Agentes de IA", "Bots de Telegram", "LangGraph"],
  },
  {
    icon: CloudCog,
    tag: "CLOUD & APIS",
    title: "Automatización Cloud e Integración de APIs",
    description:
      "Arquitecturas serverless de alta disponibilidad en Google Cloud, Vercel y Supabase. Integración de APIs REST/GraphQL, webhooks y automatización de procesos.",
    keywords: ["Arquitectura Cloud", "Integración de APIs", "Serverless"],
  },
  {
    icon: ReceiptText,
    tag: "ECUADOR SRI",
    title: "Facturación Electrónica SRI e Inventario",
    description:
      "Sistemas comerciales para negocios en Ecuador con catálogo de productos, control de inventario y emisión de comprobantes electrónicos SRI desde web o bot de Telegram.",
    keywords: ["Facturación SRI", "Control de Inventario", "Ecuador"],
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 border-t border-neutral-100 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-2">
            Servicios
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-3">
            ¿Qué soluciones de software a medida e IA desarrolla Ecloudlab?
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 max-w-2xl">
            Construimos sistemas listos para producción para empresas y emprendedores en Ecuador y Latinoamérica, desde software a medida hasta productos propios como{" "}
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="rounded-2xl border border-neutral-200 bg-white p-7 flex flex-col justify-between hover:border-neutral-400 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-9 h-9 rounded-lg border border-neutral-200 bg-gray-50 flex items-center justify-center text-neutral-700">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    {service.title}
                  </h3>

                  <p className="text-sm text-neutral-500 leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-100">
                  {service.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-gray-50 border border-neutral-200 text-neutral-600"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabla comparativa GEO */}
        <div className="mt-14">
          <h3 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-tight mb-2">
            ¿Qué opción conviene según el objetivo de tu empresa?
          </h3>
          <p className="text-sm text-neutral-500 mb-5 max-w-2xl">
            Compara nuestros servicios a medida y nuestra plataforma lista para usar antes de definir el alcance.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-gray-50 text-xs font-mono uppercase tracking-wider text-neutral-500">
                  <th className="px-5 py-3.5">Solución</th>
                  <th className="px-5 py-3.5">Ideal para</th>
                  <th className="px-5 py-3.5">Tecnología base</th>
                  <th className="px-5 py-3.5">Modalidad</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-neutral-600">
                <tr>
                  <td className="px-5 py-4 font-semibold text-neutral-900">Software a Medida y SaaS</td>
                  <td className="px-5 py-4">Startups y empresas que lanzan plataformas propias o paneles internos</td>
                  <td className="px-5 py-4">Next.js, React, TypeScript, Laravel, PostgreSQL</td>
                  <td className="px-5 py-4">Proyecto a medida</td>
                </tr>
                <tr className="bg-gray-50/50">
                  <td className="px-5 py-4 font-semibold text-neutral-900">Agentes de IA Autónomos</td>
                  <td className="px-5 py-4">Equipos que automatizan atención, consultas o flujos en WhatsApp/Telegram</td>
                  <td className="px-5 py-4">LangGraph, Python, Gemini, OpenAI, Claude</td>
                  <td className="px-5 py-4">Proyecto o integración</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-neutral-900">Arquitectura Cloud y APIs</td>
                  <td className="px-5 py-4">Negocios que conectan ERPs, pagos, webhooks y procesos serverless</td>
                  <td className="px-5 py-4">Google Cloud, Supabase, FastAPI, Vercel</td>
                  <td className="px-5 py-4">Consultoría e ingeniería</td>
                </tr>
                <tr className="bg-gray-50/50">
                  <td className="px-5 py-4 font-semibold text-neutral-900">
                    <a
                      href="https://fact.ecloudlab.com/"
                      target="_blank"
                      rel="noopener"
                      className="underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900"
                    >
                      Fact Ecloudlab ↗
                    </a>
                  </td>
                  <td className="px-5 py-4">Comercios en Ecuador que facturan al SRI por chat o entrenan vendedores</td>
                  <td className="px-5 py-4">WhatsApp, Telegram, SRI Ecuador, Voz IA</td>
                  <td className="px-5 py-4">Pago por uso (sin mensualidad)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
