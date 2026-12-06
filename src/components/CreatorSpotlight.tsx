import React from "react";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";

export function CreatorSpotlight() {
  return (
    <section id="creator" className="py-20 border-t border-neutral-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl border border-neutral-200 bg-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-2">
              Autoría y Criterio Técnico · E-E-A-T
            </div>
            <h2 className="text-2xl font-bold text-neutral-900 tracking-tight mb-3">
              Brian Pomaquero — Fundador de Ecloudlab
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed mb-3">
              Desarrollador de software full-stack y arquitecto de soluciones de IA en Ecuador y Latinoamérica. Diseña sistemas en producción que van desde plataformas SaaS y APIs en la nube hasta agentes autónomos y facturación electrónica integrada al SRI.
            </p>
            <p className="text-sm text-neutral-500 leading-relaxed mb-6">
              <strong className="font-semibold text-neutral-800">Enfoque práctico:</strong> en empresas de Ecuador y LATAM, el mayor retorno de la IA no está en demos genéricas, sino en conectar modelos de lenguaje directamente a flujos reales —como emitir comprobantes SRI desde WhatsApp o evaluar llamadas comerciales sobre inventarios reales— con control de costos y trazabilidad.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <a
                href="https://www.brianpomaquero.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-full bg-neutral-900 text-white hover:bg-neutral-800 transition-colors"
              >
                <span>Portafolio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://github.com/edwardrian"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-full border border-neutral-200 text-neutral-700 hover:border-neutral-400 hover:text-neutral-900 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/pomaqueroquimiz/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-full border border-neutral-200 text-neutral-700 hover:border-neutral-400 hover:text-neutral-900 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>

            <div className="border-t border-neutral-100 pt-4 text-xs text-neutral-500 space-y-2">
              <p>
                Publicado: <time dateTime="2026-11-12" className="font-medium text-neutral-700">12 de noviembre de 2026</time> · Última actualización: <time dateTime="2026-12-05" className="font-semibold text-neutral-900">5 de diciembre de 2026</time>
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-mono uppercase tracking-wider text-[10px] text-neutral-400">Referencias técnicas:</span>
                <a
                  href="https://www.sri.gob.ec/facturacion-electronica"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-700 underline decoration-neutral-300 hover:decoration-neutral-900"
                >
                  SRI Facturación Electrónica ↗
                </a>
                <a
                  href="https://nextjs.org/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-700 underline decoration-neutral-300 hover:decoration-neutral-900"
                >
                  Documentación Next.js ↗
                </a>
                <a
                  href="https://langchain-ai.github.io/langgraph/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-700 underline decoration-neutral-300 hover:decoration-neutral-900"
                >
                  LangGraph Docs ↗
                </a>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-200 bg-gray-50 text-neutral-600 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Disponible para Proyectos</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
