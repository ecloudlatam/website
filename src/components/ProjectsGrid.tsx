import React from "react";
import { ArrowUpRight, MessageSquareText, PhoneCall } from "lucide-react";

export function ProjectsGrid() {
  return (
    <section id="projects" className="py-20 border-t border-neutral-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-2">
            Proyectos
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-3">
            Sistemas Activos
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 max-w-xl">
            Plataformas de software en producción con clientes activos y agentes de IA autónomos diseñados con foco en confiabilidad y privacidad.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6">
          {/* LAB.01 — Fact Ecloudlab (Featured Flagship) */}
          <div className="rounded-2xl border border-neutral-900/15 bg-gradient-to-b from-white to-gray-50/70 p-7 sm:p-9 shadow-sm hover:border-neutral-400 transition-colors">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>En Producción · Clientes Activos</span>
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-neutral-900 text-white">
                  Producto Principal
                </span>
              </div>
              <span className="text-xs font-mono text-neutral-400">
                LAB.01
              </span>
            </div>

            <div className="max-w-3xl">
              <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-3">
                Fact Ecloudlab
              </h3>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-6">
                Factura electrónicamente al SRI en segundos por WhatsApp y Telegram (por voz o texto) o entrena a tu equipo comercial con un simulador de llamadas con IA. Sin mensualidades ni contratos: pagas solo por lo que usas.
              </p>
            </div>

            {/* Two Real Product Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="rounded-xl border border-neutral-200 bg-white p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-900">
                    <MessageSquareText className="w-4 h-4 text-neutral-700" />
                    <span>Facturación SRI por WhatsApp y Telegram</span>
                  </div>
                  <span className="text-xs font-mono font-medium text-neutral-900 whitespace-nowrap">
                    USD 0,15 / fact.
                  </span>
                </div>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  Emite comprobantes electrónicos por voz o texto sin suscripción mensual. Incluye consulta al Registro Civil, catálogo, proformas y reportes.
                </p>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-neutral-950 text-white p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                    <PhoneCall className="w-4 h-4 text-emerald-400" />
                    <span>Simulador de Llamadas con IA</span>
                  </div>
                  <span className="text-xs font-mono font-medium text-emerald-400 whitespace-nowrap">
                    USD 0,20 / min.
                  </span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  Evalúa y entrena vendedores con escenarios y productos reales. Amplía con bolsa de IA para generación de imágenes con tu marca y chat de voz.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-7">
              {[
                "Facturación SRI",
                "WhatsApp y Telegram",
                "Voz y Texto",
                "Simulador de Ventas IA",
                "Pago por Uso",
                "Sin Mensualidades",
              ].map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white border border-neutral-200 text-neutral-600"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-5 border-t border-neutral-200/80 flex flex-wrap items-center justify-between gap-4 text-xs">
              <a
                href="https://fact.ecloudlab.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 text-white font-medium hover:bg-neutral-800 transition-colors"
              >
                <span>Ir a Fact Ecloudlab</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="font-mono text-neutral-400">
                fact.ecloudlab.com
              </span>
            </div>
          </div>

          {/* LAB.02 — Nexus Bank Agent */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-7 sm:p-8 flex flex-col justify-between hover:border-neutral-400 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>En Producción</span>
                </span>
                <span className="text-xs font-mono text-neutral-400">
                  LAB.02
                </span>
              </div>

              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                Nexus Bank Agent
              </h3>

              <p className="text-sm text-neutral-500 leading-relaxed mb-6">
                Copiloto bancario autónomo multiusuario en Telegram con Google Cloud Pub/Sub, LangGraph y Gemini. Ejecuta categorización de transacciones, consultas de saldo y ciclos de asesoría con latencia sub-segundo.
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {["LangGraph", "Gemini", "GCP Pub/Sub", "Python", "Supabase"].map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-gray-50 border border-neutral-200 text-neutral-600"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
              <a
                href="https://nexus-bank.ecloudlab.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-neutral-900 hover:text-neutral-600 transition-colors"
              >
                <span>Abrir Agente en Vivo</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
              </a>
              <span className="font-mono text-neutral-400">
                nexus-bank.ecloudlab.com
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
