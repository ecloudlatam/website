import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section className="pt-24 pb-20 md:pt-32 md:pb-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Launch Announcement Pill */}
        <a
          href="https://fact.ecloudlab.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-200 bg-gray-50 text-neutral-700 hover:border-neutral-400 hover:bg-white text-xs font-medium mb-8 transition-colors group"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>
            <strong className="font-semibold text-neutral-900">Fact Ecloudlab</strong> · Ya en producción con clientes activos
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 transition-colors" />
        </a>

        {/* Clean Minimalist Heading */}
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-neutral-900 mb-6 leading-[1.1]">
          Desarrollo de Software a Medida e IA Autónoma.
        </h1>

        {/* Direct GEO Answer (60-80 words) */}
        <p className="text-base sm:text-lg text-neutral-600 max-w-2xl mx-auto mb-8 leading-relaxed">
          <strong className="font-semibold text-neutral-900">Ecloudlab</strong> es un estudio de ingeniería de software e inteligencia artificial en Ecuador que construye aplicaciones web, plataformas SaaS, APIs en la nube y agentes de IA autónomos con Next.js, TypeScript, Python y LangGraph para empresas en Ecuador y Latinoamérica. Además, operamos{" "}
          <a
            href="https://fact.ecloudlab.com/"
            target="_blank"
            rel="noopener"
            className="font-semibold text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900 transition-colors"
          >
            Fact Ecloudlab
          </a>
          , nuestra plataforma de facturación electrónica SRI por WhatsApp y Telegram (desde USD 0,15/factura, sin mensualidades) y simulador de ventas con IA.
        </p>

        {/* Scannable Key Points (GEO Summary) */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-2xl mx-auto mb-10 text-left text-xs sm:text-sm text-neutral-600">
          <li className="flex items-start gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
            <span>
              <strong className="font-semibold text-neutral-900">Software a medida y SaaS:</strong> plataformas full-stack en Next.js, React, Laravel y Python listas para producción.
            </span>
          </li>
          <li className="flex items-start gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
            <span>
              <strong className="font-semibold text-neutral-900">Agentes de IA con estado:</strong> flujos autónomos con LangGraph, Gemini, OpenAI y Claude integrados a tus APIs.
            </span>
          </li>
          <li className="flex items-start gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
            <span>
              <strong className="font-semibold text-neutral-900">Facturación SRI y ventas IA:</strong> producto listo en{" "}
              <a
                href="https://fact.ecloudlab.com/"
                target="_blank"
                rel="noopener"
                className="font-medium text-neutral-900 underline decoration-neutral-300 hover:decoration-neutral-900"
              >
                fact.ecloudlab.com
              </a>{" "}
              con pago por uso y cero mensualidades.
            </span>
          </li>
          <li className="flex items-start gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
            <span>
              <strong className="font-semibold text-neutral-900">Ecuador y LATAM:</strong> operación remota con arquitectura cloud en Google Cloud, Vercel y Supabase.
            </span>
          </li>
        </ul>

        {/* Simple Action CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://fact.ecloudlab.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-medium rounded-full bg-neutral-900 text-white hover:bg-neutral-800 transition-colors"
          >
            <span>Conocer Fact Ecloudlab</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <Link
            href="#projects"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-medium rounded-full border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 hover:text-neutral-900 transition-colors"
          >
            <span>Ver Sistemas Activos</span>
            <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
          </Link>
        </div>
      </div>
    </section>
  );
}
