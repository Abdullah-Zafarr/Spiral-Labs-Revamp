# Spiral Labs — AI Engineering Studio

> Senior AI engineering studio. Production AI systems, shipped and kept live.

A ground-up revamp of the Spiral Labs studio digital experience, engineered with Next.js 16, React 19, and Tailwind CSS v4.

---

## Overview

Spiral Labs partners with forward-thinking enterprises to design, train, evaluate, and deploy production-grade AI systems with strict reliability, latency, and observability guarantees.

This repository contains the complete frontend architecture and design system for the Spiral Labs platform revamp, emphasizing:
- High-contrast visual hierarchy with a bespoke dark void palette (`#050B09`).
- Dynamic interactive accent theme engine (**Neon Jade**, **Yellow Punk**, and **Sunglow Gold**).
- Tactile physical UI interactions (floating pill header, custom WebKit scrollbars, responsive capabilities grid, and interactive `.fill-hover` cards).
- Immersive 3D compositions with radial masking and ambient glow accents.

---

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Typography**: Inter Tight, Plus Jakarta Sans, JetBrains Mono via `next/font/google`
- **Icons**: Custom SVG vector components & [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)

---

## Key Features & Sections

### 1. Dynamic Accent Switcher
Switch between three distinctive visual moods with full CSS custom property propagation:
- **Neon Jade** (`#60FD60`): High-energy studio green.
- **Yellow Punk** (`#CEF302`): Electric industrial yellow.
- **Sunglow Gold** (`#ECB159`): Warm editorial amber.

### 2. Floating Pill Navigation
- Translucent backdrop blur with dynamic accent border transitions.
- Interactive theme toggle pill with animated indicator.
- Fast anchor jumping with smooth scrolling behavior.

### 3. High-Impact Hero Section
- Full-bleed loud canvas with exposed geometric grid overlay (`.grid-lines`).
- 3D spatial engine composition with custom radial fade masking.
- Hand-drawn decorative SVG flourishes (`#` doodle, burst rays, and motion swoosh).
- Frosted glass floating metrics bar delivering key SLA proof points:
  - **99.97%** uptime
  - **<200ms** tool call latency
  - **30+** live production systems

### 4. Capabilities Grid
Modular 8-discipline engineering overview with high-contrast inverted hover states:
1. **Autonomous Agents**: Multi-step systems with planning and self-verification.
2. **Conversational AI**: Grounded multi-turn assistants with sub-150ms P95 latency.
3. **Predictive ML**: Forecasting and anomaly detection delivering 2.3× ROI lift.
4. **RAG & Knowledge**: Retrieval with verified citations and <1.2% hallucination rate.
5. **Computer Vision**: Detection and OCR running at 60+ FPS throughput.
6. **Evaluation Suites**: Benchmarks, drift monitoring, and CI/CD pipelines.
7. **MLOps & Infra**: Multi-cloud K8s/Ray deployments with cost guardrails.
8. **Custom Builds**: Bespoke architectures with 30-day handover guarantee.

### 5. Selected Production Work
Curated enterprise deployments across EdTech, GovTech, Healthcare, Community, and Education.

### 6. Transparent Engagement Models
- **Discovery sprint**: 2 weeks, fixed price, working prototype.
- **Fixed-scope build**: 6–12 weeks, production system, weekly demos.
- **Retained pod**: Ongoing dedicated senior AI engineering capacity.

---

## Project Structure

```text
├── app/
│   ├── globals.css          # Design tokens, scrollbar styling, hover transitions
│   ├── layout.tsx           # Google font integration, metadata, root layout
│   ├── page.tsx             # Interactive landing page and components
│   └── services/            # Deep-linked capabilities route
│       └── page.tsx
├── public/                  # Brand marks, 3D graphics, glow assets, and favicons
├── next.config.mjs          # Next.js configuration
├── postcss.config.mjs       # Tailwind CSS v4 PostCSS plugin setup
├── tsconfig.json            # TypeScript compiler configuration
└── package.json             # Dependencies and build scripts
```

---

## Getting Started

### Prerequisites
- Node.js 18.18+ or 20+
- npm, pnpm, or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Abdullah-Zafarr/Spiral-Labs-Revamp.git
cd Spiral-Labs-Revamp

# Install dependencies
npm install
```

### Development

Run the development server with Turbopack:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to view the site.

### Production Build

```bash
npm run build
npm run start
```

---

## License & Engagements

Every client engagement is delivered under mutual NDA. Code, weights, and model artifacts are work-for-hire, owned entirely by the client.
