# Ecloudlab — AI Innovation & Experimental Software Lab ⚡

> Landing page oficial y vitrina de investigación de **Ecloudlab** ([ecloudlab.com](https://ecloudlab.com/)).  
> Construido con **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS** y **Lucide React**.

---

## 👨‍💻 Founder & Leadership

- **Founder & Lead AI Engineer:** [Brian Pomaquero](https://www.brianpomaquero.com/)
- **Contact:** `ecloudlatam@gmail.com`
- **GitHub:** [@edwardrian](https://github.com/edwardrian)
- **LinkedIn:** [linkedin.com/in/pomaqueroquimiz](https://www.linkedin.com/in/pomaqueroquimiz/)

---

## 🧪 The Lab & Featured Projects

| Project | Status | Tech Stack | Link |
| :--- | :--- | :--- | :--- |
| **Fact Ecloudlab** *(Flagship)* | 🟢 **Active / Production** | Laravel 13, Filament, FastAPI, LangGraph, WhatsApp/Telegram, SRI Ecuador, Voz IA | [fact.ecloudlab.com](https://fact.ecloudlab.com/) |
| **Nexus Bank Agent** | 🟢 **Active / Production** | LangGraph, Gemini, GCP Pub/Sub, Telegram, PostgreSQL | [nexus-bank.ecloudlab.com](https://nexus-bank.ecloudlab.com/) |
| **OmniVoice AI** | 🟡 **In Development / Beta** | WebRTC, Whisper Large, ElevenLabs, FastAPI, Docker | Private Preview |
| **DocuSense Graph** | 🟣 **Research Prototype** | Graph RAG, Neo4j, Claude 3.5, pgvector | Internal Research |
| **Ecloud Shield** | 🔵 **Core Infrastructure** | Deterministic Guardrails, OAuth 2.1, RLS | System Wide |

---

## 🔍 SEO, GEO e Interlinking del Ecosistema

El sitio principal ([ecloudlab.com](https://ecloudlab.com/)) aplica prácticas de **SEO técnico y GEO (Generative Engine Optimization)** para citación en Google AI Overviews, ChatGPT y Perplexity:

- **Crawlers de IA (`src/app/robots.ts`):** acceso explícito para `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot` y `Googlebot` (restringiendo únicamente `/api/`).
- **Anatomía de contenido GEO:** primer párrafo de respuesta directa (60–80 palabras) + bullets clave en `Hero.tsx`, H2s en formato pregunta y tabla comparativa de soluciones en `ServicesSection.tsx`, criterio práctico con autoría de **Brian Pomaquero** y 3 fuentes técnicas (SRI, Next.js, LangGraph) en `CreatorSpotlight.tsx`, y 5 FAQs con `FAQPage` JSON-LD en `FaqSection.tsx`.
- **Datos estructurados (`src/app/layout.tsx` y `src/app/page.tsx`):** grafos JSON-LD de `WebSite`, `WebPage` (con `datePublished`/`dateModified`), `Organization`, `Person`, `SoftwareApplication` y `FAQPage`.
- **Interlinking bidireccional:** enlaza contextualmente hacia **Fact Ecloudlab** ([fact.ecloudlab.com](https://fact.ecloudlab.com/)) desde Hero, Proyectos, Servicios/Tabla y FAQ (y Fact Ecloudlab enlaza de vuelta hacia `ecloudlab.com`), manteniendo variedad semántica sin *keyword stuffing*.
- **Mantenimiento de fechas:** cuando se realicen cambios reales de contenido en la home, actualizar `lastModified` en `src/app/sitemap.ts`, `dateModified` en `src/app/layout.tsx` y la fecha visible en `src/components/CreatorSpotlight.tsx`.

---

## 🧱 Arquitectura y Estructura del Proyecto

```
.
├── src/
│   ├── app/
│   │   ├── api/                  # Endpoints API (contacto)
│   │   ├── globals.css           # Tailwind base, CSS variables y estilos globales
│   │   ├── layout.tsx            # RootLayout con SEO, viewport, OpenGraph y JSON-LD
│   │   ├── manifest.ts           # Web App Manifest
│   │   ├── not-found.tsx         # Página 404
│   │   ├── page.tsx              # Página principal + JSON-LD SoftwareApplication y FAQPage
│   │   ├── privacy/page.tsx      # Política de Privacidad
│   │   ├── robots.ts             # Reglas dinámicas de crawlers (incluye bots IA)
│   │   ├── sitemap.ts            # Sitemap dinámico
│   │   └── terms/page.tsx        # Términos de Servicio
│   └── components/
│       ├── AgentGraphSimulator.tsx # Simulador visual de grafo de agentes
│       ├── CallToAction.tsx      # Banner de contacto
│       ├── CreatorSpotlight.tsx  # Autoría E-E-A-T, criterio técnico, fechas y referencias
│       ├── FaqSection.tsx        # Preguntas frecuentes + fuente de FAQPage Schema
│       ├── Footer.tsx            # Footer y contacto
│       ├── Hero.tsx              # Hero + respuesta directa GEO + bullets clave
│       ├── Navbar.tsx            # Barra de navegación responsive
│       ├── PhilosophyStack.tsx   # Pilares de arquitectura + stack técnico
│       ├── ProjectsGrid.tsx      # Vitrina de sistemas activos (incluye Fact Ecloudlab)
│       ├── ServicesSection.tsx   # Servicios en formato pregunta + tabla comparativa
│       ├── SpotlightCard.tsx     # Tarjeta con efecto spotlight
│       └── TelemetryConsole.tsx  # Consola de telemetría
├── public/
│   ├── apple-icon.png
│   ├── favicon.svg
│   ├── og-preview.png
│   └── og-preview.svg
├── package.json
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── vercel.json
```

---

## 💻 Desarrollo Local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Compilar para producción
npm run build

# 4. Probar build de producción localmente
npm run start
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🚀 Despliegue en Vercel

### Opción 1: Vercel CLI
```bash
vercel --prod
```

### Opción 2: Git / Dashboard de Vercel
1. Conecta este repositorio en [Vercel Dashboard](https://vercel.com/new).
2. Vercel detectará el framework **Next.js** de forma automática.
3. Asigna tu dominio personalizado `ecloudlab.com`.

---

## 📄 Licencia & Copyright

© 2026 **Ecloudlab**. All rights reserved.  
Founded & engineered by [Brian Pomaquero](https://www.brianpomaquero.com/).
