# CLAUDE.md

<!-- ═══════════════════════════════════════════════════════════════
     GLOBAL SECTIONS — copy as-is to any project
     ═══════════════════════════════════════════════════════════════ -->

## [GLOBAL] Workflow

**Ask Before Acting** — Never assume. Ask all necessary clarifying questions before writing code, modifying files, or drafting a complex implementation plan.

**Tool & Skill Utilization** — Always prefer specialized skills, MCP servers, and tools over brute-force code generation.

**Edit, don't rewrite** — Edit only what changes. Never rewrite entire files.

**No filler** — No preambles, no end-of-response summaries, no explaining the obvious. Do not repeat unchanged code in responses.

**Test before done** — Verify it works before declaring a task complete. The method is left to the model's judgment based on context.

---

## [GLOBAL] Skills Protocol

Before any work, activate the relevant skill:

| Skill | When to use |
|---|---|
| `ui-ux-pro-max` | UI/UX design and component creation |
| `impeccable` | Auditing and refining existing UI |
| `gpt-taste` | GSAP animations and premium motion UX |
| `design-taste-frontend` | CSS architecture and frontend performance |
| `vercel-react-best-practices` | React performance and memory optimization |

---

## [GLOBAL] Memory Bank

`docs/` is the living memory of the project. **Read at the start of every session before any other action.**

### Session start protocol
1. Read `docs/activeContext.md` — current focus, recent decisions, immediate next steps
2. Read `docs/progress.md` — task completion status
3. Do not re-index the codebase or analyze git log before reading these two files

### Update protocol

| When | Action |
|---|---|
| Complete a phase or feature | Update `docs/progress.md` + relevant file in `docs/plans/` |
| Architectural decision | Add/update in `docs/10-architecture/` or `docs/20-domain/` |
| New domain logic or rules | Document in `docs/20-domain/` |
| New roadmap or plan | Create file in `docs/plans/` |
| Anything that would be lost between conversations | Find the right place in `docs/` and write it |

### docs/ structure

```
docs/
  activeContext.md          ← session anchor (always read first)
  progress.md               ← task completion tracker
  00-overview/              ← product overview
  10-architecture/          ← architecture decisions (ADRs, C4, etc.)
  20-domain/                ← domain logic and rules
  30-interfaces/            ← API specs, schemas
  40-operations/            ← deployment, lifecycle
  50-ai-adapters/           ← AI/LLM strategies
  plans/                    ← roadmaps and feature plans
```

Goal: `docs/` always reflects the current state — not a changelog, but an up-to-date reference.

---
---

<!-- ═══════════════════════════════════════════════════════════════
     SECCIONES PROYECTO — personalizar para cada proyecto
     ═══════════════════════════════════════════════════════════════ -->

## [PROJECT] Stack

- React 19 + Vite 8 (plugin Oxc)
- Tailwind CSS 4 + PostCSS + Autoprefixer
- Framer Motion 12 (animaciones)
- Lucide React (iconografía)
- Sin backend — SPA estática pura
- Docker + Nginx (producción), Nginx gestiona SPA routing

---

## [PROJECT] Commands

```bash
npm run dev      # Dev server con HMR
npm run build    # Compilación a /dist/
npm run preview  # Vista previa del build
npm run lint     # ESLint
```

---

## [PROJECT] Architecture

Landing page de agencia de automatización empresarial. SPA estática sin backend propio. El contacto se canaliza a WhatsApp. Tailwind v4 (proceso integrado via `@tailwindcss/postcss`).

### Module structure

```
src/
  main.jsx                          ← entry point
  App.jsx                           ← layout raíz
  index.css                         ← estilos globales + Tailwind + keyframes
  data/
    site.js                         ← ÚNICA fuente de datos: nav, services, steps, stats, problems, contact
  components/
    layout/
      Header.jsx                    ← navbar fixed + mobile menu (Framer Motion)
      Footer.jsx                    ← footer + aurora gradient
    sections/                       ← secciones del landing en orden
      Hero.jsx                      ← starfield background, badge, CTA
      Problem.jsx                   ← problemas empresariales
      Services.jsx                  ← 6 servicios en grid
      HowItWorks.jsx                ← 4 pasos con arrows
      Stats.jsx                     ← KPIs: 24/7, 0% errores, 3x eficiencia
      ContactCTA.jsx                ← formulario + WhatsApp links (203 líneas)
    ui/                             ← componentes reutilizables
      AuroraButton.jsx              ← botón gradient con glow
      SpotlightCard.jsx             ← card con mouse-tracked spotlight
      StarfieldBackground.jsx       ← canvas 3D stars parallax
      ParticlesBackground.jsx       ← canvas grid dots + wave animation
```

### Tailwind custom tokens

```
aptux-dark, aptux-darker            ← fondos
aptux-blue, aptux-blue-light, aptux-blue-dark, aptux-electric  ← paleta
aptux-purple                        ← acento
animate-pulse-slow, animate-float, animate-glow  ← animaciones custom
```

---

## [PROJECT] Domain

**Aptux** es una agencia de automatización empresarial. El sitio comunica propuesta de valor, servicios y genera leads.

### Servicios (6)
WhatsApp API — Automatización n8n — Airtable — IA — Analytics — Soporte 24/7

### Flujo de conversión (4 pasos)
Diagnóstico → Diseño → Implementación → Escalado

### Contacto
- WhatsApp directo: `https://wa.me/34667895697`
- Email: `hola@aptux.es`
- Portal chatbot: `https://chat.aptux.es`
- El formulario de ContactCTA redirige a WhatsApp con mensaje pre-formado

### Datos del sitio
Todo el contenido (textos, servicios, pasos, stats, nav) vive en `src/data/site.js`. **Cambiar textos solo ahí, nunca en los componentes.**

---

## [PROJECT] Integraciones externas

| Servicio | Uso |
|---|---|
| WhatsApp API | Canal de contacto principal |
| n8n | Automatización backend (no integrado en frontend) |
| Airtable | Gestión de datos clientes (no integrado en frontend) |
| Google Fonts | Inter (CDN) |

---

## [PROJECT] Deploy

**Docker + Nginx** para producción:
- Multi-stage build: Node 20 (build) → nginx:alpine (serve)
- SPA routing: `try_files $uri $uri/ /index.html`
- Cache inmutable para `/assets/` (hashes Vite)
- Gzip habilitado

---

## [PROJECT] Current state

Landing page completa y funcional:
- Diseño implementado al 100%
- Responsive (mobile, tablet, desktop)
- Animaciones y microtransiciones
- Formulario redirige a WhatsApp
- Docker/Nginx configurado para deploy

Pendiente/fuera de scope frontend:
- Backend API
- Gestión real de leads
- Integración n8n y Airtable en producción
- Analytics (mencionado pero no implementado en código)
- Testing (no configurado)
