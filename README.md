<div align="center">

# Spiral Labs — AI Engineering Studio

<p align="center">
  <strong>Senior AI systems engineering studio. Mission-critical AI systems, shipped to production and kept live under strict enterprise SLAs.</strong>
</p>

[![Next.js](https://img.shields.io/badge/Next.js-16.4.5-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Turbopack](https://img.shields.io/badge/Turbopack-Enabled-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://turbo.build/pack)
[![Production SLA](https://img.shields.io/badge/Production%20SLA-99.97%25-60FD60?style=for-the-badge&labelColor=050B09)](https://github.com/Abdullah-Zafarr/Spiral-Labs-Revamp)

</div>

---

## 📸 Visual Showcase

### 1. Landing Experience & 3D Spatial Canvas
High-impact hero section featuring a custom Three.js WebGL canvas, exposed geometric layout grid (`.grid-lines`), floating translucent navigation, and a frosted glass proof-of-work SLA telemetry bar.

<p align="center">
  <img src="public/screenshots/hero-preview.png" alt="Spiral Labs Hero Experience" width="100%" />
</p>

### 2. Interactive Capabilities Grid
Modular 8-discipline engineering cards powered by dynamic SVG architecture diagrams with smooth keyframe state animations and expandable view controls.

<p align="center">
  <img src="public/screenshots/capabilities-preview.png" alt="Capabilities Architecture Grid" width="100%" />
</p>

### 3. Services Catalog & Technical Domain Filtering
Full-bleed catalog featuring interactive category filters (`Agents`, `NLP`, `ML`, `Vision`, `Infra`), detailed architectural specifications, and transparent engagement tiers.

<p align="center">
  <img src="public/screenshots/services-preview.png" alt="Services Catalog & Filters" width="100%" />
</p>

### 4. Production Engineering Deployments (`/work`)
Documented production case studies across high-compliance domains (EdTech, GovTech, Healthcare HIPAA pipelines, and real-time vision OCR).

<p align="center">
  <img src="public/screenshots/work-preview.png" alt="Selected Work & Case Studies" width="100%" />
</p>

### 5. Studio Narrative & Engineering Standards (`/about`)
Transparent breakdown of studio operating principles, track record, regional deployment compliance (EU, US, MENA), and IP ownership guarantees.

<p align="center">
  <img src="public/screenshots/about-preview.png" alt="About Studio Narrative" width="100%" />
</p>

---

## ⚡ Core Architectural Pillars

### 🎨 1. Dynamic Accent Theme Engine
Seamless global mood switching without layout flash, propagating CSS custom properties across all vector graphics and interface tokens:
- **Neon Jade** (`#60FD60`) — High-energy studio green (default signature).
- **Yellow Punk** (`#CEF302`) — Electric industrial yellow.
- **Sunglow Gold** (`#ECB159`) — Warm editorial amber.

### 📐 2. Tactile Physical Interface Design
- **Floating Pill Navigation**: Frosted backdrop blur (`backdrop-blur-md`) with real-time accent border responses and interactive route popovers.
- **Hairline Borders**: Ultra-refined 1px dividers (`rgba(253, 253, 248, 0.12)`) delivering crisp architectural structure without visual noise.
- **Inverted `.fill-hover` States**: Interactive card transitions with high-contrast inverted typography upon user interaction.
- **Hardware-Accelerated Diagrams**: Inline SVG systems featuring `.cap-flow`, `.cap-pulse`, and `.cap-seq` animations with automatic `@media (prefers-reduced-motion)` fallbacks.

### 🧠 3. Mission-Critical Production Benchmarks
Every engineering discipline is grounded in verified production metrics:
- **Autonomous Agents**: Multi-step LangGraph / Claude systems with `<200ms` tool call latency and `94.7%` task success rate.
- **Conversational AI**: Grounded streaming architectures with `<150ms` P95 latency and `96.2%` intent accuracy.
- **Predictive ML**: Tabular & event stream models delivering `42%` MAE reduction and `2.3×` measured ROI lift.
- **RAG & Knowledge**: Hybrid lexical/vector retrieval via `pgvector` with `<1.2%` bounded hallucination and `100%` page citations.
- **Computer Vision**: Quantized INT8 edge & cloud models delivering `60+ FPS` throughput with `91.8%` mAP@50.
- **CI Evaluation Suites**: Automated drift detection and golden dataset gating before every model release.

---

## 🗺️ Route Directory

| Route | Title | Description | Key Components |
|---|---|---|---|
| `/` | **Landing Page** | Flagship studio experience | `ThreeHeroCanvas`, `CapabilityDiagram`, `BuiltWithSection` |
| `/services` | **Services Catalog** | Comprehensive 8-capability directory | Category filters, specification matrices, engagement models |
| `/work` | **Production Work** | Enterprise client case studies | Architectural ledger cards, live SLA proof points |
| `/about` | **Studio Narrative** | Philosophy, history, and team | 6 operating principles, 4-phase evolution timeline |
| `/contact` | **Project Scoping** | Interactive scoping inquiry form | Query param preselection (`?service=...`), budget selector |
| `/faq` | **Frequently Asked** | Honest technical & commercial answers | Categorized accordion with zero-fluff answers |
| `/blog` | **Insights & Notes** | Technical deep dives & field notes | Architecture articles, system retrospectives |
| `/join` | **Careers** | Senior engineering roles & culture | Density principles, open positions, technical bar |

---

## 🛠️ Tech Stack & Engineering Standards

- **Core Framework**: [Next.js 16](https://nextjs.org/) (Turbopack, App Router, React Server Components)
- **UI Engine**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with pure CSS `@theme` variables
- **3D Graphics**: [Three.js](https://threejs.org/) with hardware-accelerated canvas and radial masking
- **Typography**: [Inter Tight](https://fonts.google.com/specimen/Inter+Tight), [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via `next/font/google`
- **Icons & Graphics**: Handcrafted SVG vector illustrations, custom path animations, and Lucide React
- **Quality & Types**: Strict TypeScript 5 with zero `any` emissions

---

## 📁 Repository Structure

```text
spiral-labs-revamp/
├── app/
│   ├── about/               # /about — Studio philosophy, team & track record
│   ├── blog/                # /blog — Production engineering notes & insights
│   ├── contact/             # /contact — Project scoping & intake interface
│   ├── faq/                 # /faq — Technical, commercial & governance FAQ
│   ├── join/                # /join — Senior engineering career opportunities
│   ├── services/            # /services — Full interactive capability catalog
│   ├── work/                # /work — Enterprise production case studies
│   ├── globals.css          # Design tokens, theme variables & animation keyframes
│   ├── layout.tsx           # Root HTML, Google Fonts & viewport metadata
│   └── page.tsx             # Flagship homepage & 3D hero experience
├── components/
│   ├── BuiltWithSection.tsx # Technology stack & framework showcase
│   ├── CapabilityDiagram.tsx# Hardware-accelerated SVG interactive diagrams
│   ├── Footer.tsx           # Global studio footer, office details & socials
│   ├── Header.tsx           # Floating pill navigation & dynamic accent switcher
│   └── ThreeHeroCanvas.tsx  # Interactive 3D Three.js WebGL canvas
├── public/
│   ├── screenshots/         # High-resolution README & documentation previews
│   └── spirallab-mark-dark.png # Studio brand mark
├── next.config.mjs          # Next.js 16 compiler & experimental options
├── package.json             # Scripts & dependencies
├── postcss.config.mjs       # Tailwind CSS v4 PostCSS plugin setup
└── tsconfig.json            # Strict TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `18.18.0` or higher (`20.x` or `22.x` recommended)
- **Package Manager**: `npm`, `pnpm`, or `yarn`

### Installation

```bash
# Clone the repository
git clone https://github.com/Abdullah-Zafarr/Spiral-Labs-Revamp.git
cd Spiral-Labs-Revamp

# Install dependencies
npm install
```

### Local Development

Launch the Turbopack development server:

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the live local experience.

### Production Build & Verification

```bash
# Run production build and static analysis
npm run build

# Start local production server
npm run start
```

---

## 🔒 Commercial Models & IP Ownership

Every client engagement is delivered under mutual NDA:
- **100% Work For Hire**: All code, custom weights, prompts, and runbook artifacts are owned completely by the client.
- **Fixed Scope & Timeline**: Discovery sprint (2 weeks), Fixed-scope build (6–12 weeks), or Retained engineering pod. Weekly demos, zero surprise billing.
- **Enterprise Compliance**: Built with SOC 2 Type II, ISO 42001, and HIPAA compliance readiness.

---

## 📍 Studio Offices

- **USA**: 30 N Gould St #34523, Sheridan, WY 82801 · `+1 (307) 000-0000`
- **Pakistan**: Lahore, Punjab, Pakistan · `+92 304 548 0586`
- **Inquiries**: [work.jawwadhussain@gmail.com](mailto:work.jawwadhussain@gmail.com)
- **Socials**: [LinkedIn](https://www.linkedin.com/company/spiral-lab1/) · [X (@spirallab1)](https://x.com/spirallab1) · [Instagram](https://www.instagram.com/spirallab.official/) · [Facebook](https://www.facebook.com/profile.php?id=61579846557371)
