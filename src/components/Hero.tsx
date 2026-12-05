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

        {/* Concise Subtitle */}
        <p className="text-base sm:text-lg text-neutral-500 max-w-xl mx-auto mb-10 leading-relaxed">
          Diseñamos y desarrollamos aplicaciones web, plataformas SaaS, facturación electrónica SRI, APIs en la nube, automatización de procesos y agentes de IA autónomos para empresas en Ecuador y Latinoamérica.
        </p>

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
