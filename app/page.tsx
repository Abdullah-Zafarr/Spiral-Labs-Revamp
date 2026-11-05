"use client";

import React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CapabilityDiagram, CARD_STYLES } from "@/components/CapabilityDiagram";
import dynamic from "next/dynamic";

const ThreeHeroCanvas = dynamic(() => import("@/components/ThreeHeroCanvas"), {
  ssr: false,
  loading: () => <div className="w-[440px] h-[440px] xl:w-[500px] xl:h-[500px]" />,
});

const CAPABILITIES = [
  { n: "01", title: "Autonomous Agents", line: "Plans, acts, verifies", stack: "Claude, LangGraph", stats: [["Sub-200ms", "Tool calls"], ["94.7%", "Task success"]] },
  { n: "02", title: "Conversational AI", line: "Grounded in your data", stack: "GPT-4, Claude", stats: [["<150ms", "P95 latency"], ["96.2%", "Intent"]] },
  { n: "03", title: "Predictive ML", line: "Forecasts and anomalies", stack: "PyTorch, XGBoost", stats: [["42%", "MAE reduction"], ["1M/day", "Events"]] },
  { n: "04", title: "RAG & Knowledge", line: "Answers with citations", stack: "pgvector, Pinecone", stats: [["97.1%", "Recall@10"], ["<1.2%", "Hallucination"]] },
  { n: "05", title: "Computer Vision", line: "Detection and OCR", stack: "PyTorch, YOLOv8", stats: [["91.8%", "mAP@50"], ["60+ FPS", "Throughput"]] },
  { n: "06", title: "Evaluation Suites", line: "Drift and CI checks", stack: "GitHub, GitLab", stats: [["End to end", "Coverage"], ["Auto-alerted", "Drift"]] },
  { n: "07", title: "MLOps & Infra", line: "Multi-cloud with guardrails", stack: "AWS, GCP, Azure", stats: [["K8s, Ray", "Orchestration"], ["Terraform", "IaC"]] },
  { n: "08", title: "Custom Builds", line: "Bespoke pipelines", stack: "Workshopped scope", stats: [["6 to 12 wk", "Timeline"], ["30 day", "Handover"]] },
];

const WORK = [
  { n: "01", title: "Wellbeing Wizard", domain: "EdTech", metric: "120K", label: "active users", status: "Live, v3" },
  { n: "02", title: "Public Affairs Intelligence Platform", domain: "GovTech", metric: "2.4M", label: "docs indexed", status: "Live, v2" },
  { n: "03", title: "Healthcare Systems of Patient Flow", domain: "Healthcare", metric: "Real-time", label: "event delivery", status: "Live" },
  { n: "04", title: "Hoopoe", domain: "Books & Community", metric: "140+", label: "API endpoints", status: "Web and Native" },
  { n: "05", title: "iSMS Report Hub", domain: "Education", metric: "30", label: "field types", status: "4 AI subsystems" },
];

const ENGAGE = [
  { name: "Discovery sprint", time: "2 weeks", line: "Fixed price, a working prototype, and a scoped plan" },
  { name: "Fixed scope build", time: "6 to 12 weeks", line: "A production system, with weekly demos and weekly invoices" },
  { name: "Retained pod", time: "Ongoing", line: "1 to 3 days a week of senior AI engineering" },
];

function Arrow({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HashDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="14"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M42 14 C40 45, 35 75, 28 106" />
      <path d="M84 14 C82 44, 76 76, 70 106" />
      <path d="M14 44 C42 40, 74 36, 108 38" />
      <path d="M10 82 C38 80, 72 75, 104 77" />
    </svg>
  );
}

function BurstRays({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="12" y1="38" x2="6" y2="18" />
      <line x1="24" y1="36" x2="24" y2="10" />
      <line x1="36" y1="38" x2="42" y2="18" />
    </svg>
  );
}

function TitleSwoosh({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 28"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 16 C45 22, 140 23, 230 11 C265 6, 295 2, 318 1 C300 6, 230 15, 150 17 C80 19, 25 18, 2 16 Z" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13 2 4 14h7v8l9-12h-7V2z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

function CurlyDoodleArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 54 74" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M26 62 C14 52, 10 32, 22 18 C34 6, 48 16, 40 34 C34 48, 16 46, 20 60 C23 68, 34 70, 46 64" />
      <path d="M38 52 L47 64 L34 70" />
    </svg>
  );
}

function Hero3DVisual() {
  return (
    <div className="relative pointer-events-none select-none w-[440px] h-[440px] xl:w-[500px] xl:h-[500px] flex items-center justify-center">
      {/* Hardware-accelerated Three.js WebGL 3D Composition */}
      <ThreeHeroCanvas />

      {/* Curly Doodle Arrow */}
      <div className="pointer-events-none absolute bottom-8 right-2 z-30 text-[#050B09] rotate-[10deg]">
        <CurlyDoodleArrow className="w-10 h-14 xl:w-12 xl:h-16" />
      </div>
    </div>
  );
}

export default function Page() {
  const [showAll, setShowAll] = React.useState(false);
  const visibleCaps = showAll ? CAPABILITIES : CAPABILITIES.slice(0, 4);
  return (
    <>
      <Header />

      <main id="top">
        {/* HERO: full-bleed loud */}
        <section
          className="on-loud hero-viewport relative flex flex-col justify-between gap-8 sm:gap-10 lg:gap-12 overflow-hidden bg-[var(--accent-loud)] pt-[156px] sm:pt-[172px] lg:pt-[184px] text-[#050B09] transition-colors duration-300"
          style={{ minHeight: "100dvh" }}
        >
          <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />

          {/* Right-side 3D composition: Pure code 3D Tile, glowing orbital ring, orbs, sparkles & arrow */}
          <div className="pointer-events-none absolute top-20 lg:top-24 right-4 xl:right-16 hidden lg:flex items-center justify-center z-10 select-none">
            <Hero3DVisual />
          </div>

          <div className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-10 z-20">
            {/* Headline with chunky # doodle, 3 radiance burst rays, and dynamic swoosh */}
            <div className="relative inline-block">
              {/* # Doodle */}
              <HashDoodle className="pointer-events-none absolute -top-8 -left-6 sm:-top-10 sm:-left-10 lg:-top-14 lg:-left-14 w-12 h-12 sm:w-16 sm:h-16 lg:w-22 lg:h-22 -rotate-12 text-[#050B09]" />

              <h1 className="font-head text-[clamp(3.75rem,8.5vw,8.5rem)] leading-[0.88] font-extrabold tracking-[-0.05em] text-[#050B09]">
                <span className="brk">
                  Every{" "}
                  <span className="relative inline-block">
                    system,
                    {/* 3 Radiance Burst Rays above 'system,' */}
                    <BurstRays className="pointer-events-none absolute -top-6 sm:-top-8 lg:-top-10 right-0 sm:right-1 w-7 h-7 sm:w-9 sm:h-9 lg:w-11 lg:h-11 text-[#050B09]" />
                    {/* Dynamic tapered swoosh under 'system,' */}
                    <TitleSwoosh className="pointer-events-none absolute -bottom-3 sm:-bottom-4 lg:-bottom-5 left-1 sm:left-3 w-40 sm:w-60 lg:w-80 h-5 sm:h-7 text-[#050B09]" />
                  </span>
                </span>
                <br />
                <span className="brk">shipped.</span>
              </h1>
            </div>

            {/* Subtitle with [AI,] pill badge */}
            <div className="pointer-events-auto mt-8 sm:mt-10 max-w-xl">
              <p className="font-head text-[clamp(1.2rem,1.8vw,1.65rem)] leading-[1.25] font-medium tracking-[-0.02em] text-[#050B09]">
                Production{" "}
                <span className="inline-block rounded-md bg-[#050B09]/15 px-2 py-0.5 font-bold text-[#050B09]">
                  AI,
                </span>{" "}
                built and kept live.
              </p>

              {/* CTAs: Book a call + See capabilities */}
              <div className="reveal reveal--blur delay-2 mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#cta"
                  className="btn-interactive inline-flex h-14 items-center gap-2.5 rounded-full bg-[#050B09] px-8 text-[16px] sm:text-[17px] font-medium text-[#FDFDF8] hover:opacity-90 shadow-lg shadow-[#050B09]/20"
                >
                  Book a call
                  <Arrow size={18} />
                </a>
                <a
                  href="#capabilities"
                  className="btn-interactive inline-flex h-14 items-center rounded-full border border-[#050B09] px-8 text-[16px] sm:text-[17px] font-medium text-[#050B09] hover:bg-[#050B09] hover:text-[#FDFDF8]"
                >
                  See capabilities
                </a>
              </div>
            </div>
          </div>

          {/* Frosted Glass Floating Stats Bar */}
          <div className="reveal reveal--up delay-3 relative mx-auto w-full max-w-[1440px] px-6 lg:px-10 z-30 mt-auto pt-2 sm:pt-4 pb-20 sm:pb-24 lg:pb-[96px]">
            <div className="rounded-[24px] sm:rounded-[28px] bg-[rgba(253,253,248,0.22)] backdrop-blur-md border border-[rgba(253,253,248,0.35)] shadow-xl shadow-[#050B09]/5 p-4 sm:p-6 lg:p-7 transition-transform duration-500 ease-out hover:-translate-y-0.5">
              <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0">
                {/* 99.97% uptime */}
                <div className="group flex items-center gap-4 sm:gap-5 md:pr-6">
                  <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-[#050B09] text-[var(--accent-loud)] shadow-md transition-transform duration-300 group-hover:scale-105">
                    <BoltIcon />
                  </div>
                  <div>
                    <dd className="font-head text-[clamp(1.75rem,2.5vw,2.75rem)] leading-none font-bold tracking-[-0.04em] tabular-nums text-[#050B09]">
                      99.97%
                    </dd>
                    <dt className="mt-1 text-[13px] sm:text-[14px] font-medium text-[#050B09]/80">uptime</dt>
                  </div>
                </div>

                {/* <200ms tool calls */}
                <div className="group flex items-center gap-4 sm:gap-5 md:border-l md:border-[#050B09]/15 md:px-6 lg:px-8">
                  <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-[#050B09] text-[var(--accent-loud)] shadow-md transition-transform duration-300 group-hover:scale-105">
                    <PhoneIcon />
                  </div>
                  <div>
                    <dd className="font-head text-[clamp(1.75rem,2.5vw,2.75rem)] leading-none font-bold tracking-[-0.04em] tabular-nums text-[#050B09]">
                      &lt;200ms
                    </dd>
                    <dt className="mt-1 text-[13px] sm:text-[14px] font-medium text-[#050B09]/80">tool calls</dt>
                  </div>
                </div>

                {/* 30+ systems live */}
                <div className="group flex items-center gap-4 sm:gap-5 md:border-l md:border-[#050B09]/15 md:pl-6 lg:pl-8">
                  <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-[#050B09] text-[var(--accent-loud)] shadow-md transition-transform duration-300 group-hover:scale-105">
                    <LayersIcon />
                  </div>
                  <div>
                    <dd className="font-head text-[clamp(1.75rem,2.5vw,2.75rem)] leading-none font-bold tracking-[-0.04em] tabular-nums text-[#050B09]">
                      30+
                    </dd>
                    <dt className="mt-1 text-[13px] sm:text-[14px] font-medium text-[#050B09]/80">systems live</dt>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* CAPABILITIES: dark */}
        <section id="capabilities" className="relative z-10 -mt-10 rounded-t-[40px] bg-[#050B09] pt-14 pb-12 sm:pt-16 sm:pb-14 lg:pt-16 lg:pb-16">
          <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="reveal reveal--rise font-head max-w-[14ch] text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.045em]">
                Eight disciplines
              </h2>
              <Link
                href="/services"
                className="reveal reveal--up delay-1 group inline-flex items-center gap-2 border-b border-[rgba(253,253,248,0.3)] pb-1 text-[15px] font-medium text-[#FDFDF8] transition-colors duration-200 hover:border-[var(--accent-loud)] hover:text-[var(--accent-loud)]"
              >
                See the full catalog
                <Arrow size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {visibleCaps.map((c, idx) => {
                const s = CARD_STYLES[idx];
                const [value, label] = c.stats[0];
                return (
                  <Link
                    href="/services"
                    key={c.n}
                    style={{ backgroundColor: s.bg, color: s.ink, ["--card-bg" as string]: s.bg }}
                    className={`cap-card ${idx < 4 ? `reveal reveal--up delay-${idx + 1}` : `cap-in is-visible`} group relative flex min-h-[304px] flex-col rounded-[20px] p-5 ${
                      s.hairline ? "border border-[rgba(253,253,248,0.14)]" : ""
                    } ${idx % 2 === 1 ? "xl:mt-8" : ""}`}
                  >
                    <Arrow size={16} className="absolute top-5 right-5 opacity-60 transition-transform duration-200 group-hover:translate-x-1" />
                    <div className="flex h-[112px] items-center justify-start">
                      <CapabilityDiagram index={idx} />
                    </div>
                    <div className="mt-auto pt-5">
                      <h3 className="font-head text-[1.5rem] leading-[1.1] font-semibold tracking-[-0.03em]">{c.title}</h3>
                      <p className="mt-1.5 text-[14px] leading-[1.4] opacity-70">{c.line}</p>
                      <div className="mt-4 flex items-baseline gap-2 border-t border-current/15 pt-3">
                        <span className="font-head text-[1.5rem] leading-none font-semibold tracking-[-0.03em] tabular-nums">{value}</span>
                        <span className="text-[12px] opacity-65">{label}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                aria-expanded={showAll}
                style={{ fontFamily: "var(--font-sans)", letterSpacing: "normal" }}
                className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[rgba(253,253,248,0.3)] px-7 text-[15px] font-medium text-[#FDFDF8] transition-colors duration-200 hover:bg-[#FDFDF8] hover:text-[#050B09]"
              >
                {showAll ? "Show fewer" : "View all eight"}
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={showAll ? "rotate-180" : ""}>
                  <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        {/* WORK: paper */}
        <section id="work" className="on-paper bg-[#FDFDF8] py-16 sm:py-20 lg:py-24 text-[#050B09]">
          <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
            <h2 className="reveal reveal--rise font-head text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.045em]">
              Selected work
            </h2>
            <p className="reveal reveal--blur delay-1 mt-3 text-[16px] text-[#050B09]/70">
              Live in production with metrics shared under NDA
            </p>

            <div className="mt-10 border-t border-[#050B09]/80">
              {WORK.map((w, idx) => (
                <article
                  key={w.n}
                  className={`reveal reveal--up delay-${(idx % 5) + 1} fill-hover work-row grid grid-cols-1 items-center gap-3 border-b border-[#050B09]/20 px-2 py-6 sm:px-4 lg:grid-cols-12`}
                >
                  <span className="font-mono-x text-[13px] text-[#050B09]/60 lg:col-span-1">{w.n}</span>
                  <div className="lg:col-span-6">
                    <h3 className="font-head text-[clamp(1.35rem,2.2vw,2.25rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
                      {w.title}
                    </h3>
                    <p className="mt-1 text-[14px] text-[#050B09]/65">{w.domain}</p>
                  </div>
                  <div className="lg:col-span-4">
                    <div className="font-head text-[clamp(1.75rem,3vw,2.75rem)] leading-none font-bold tracking-[-0.04em] tabular-nums">
                      {w.metric}
                    </div>
                    <div className="mt-1 text-[13px] text-[#050B09]/65">{w.label}</div>
                  </div>
                  <div className="font-mono-x flex items-center justify-between lg:justify-end gap-2 text-[12px] text-[#050B09]/65 lg:col-span-1 lg:text-right">
                    <span>{w.status}</span>
                    <Arrow size={14} className="work-arrow shrink-0" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ENGAGE: forest */}
        <section id="engage" className="bg-[#0D3B2E] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
            <h2 className="reveal reveal--rise font-head max-w-[14ch] text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.045em]">
              Three ways to work together
            </h2>

            <div className="mt-12 grid grid-cols-1 border-t border-[rgba(253,253,248,0.25)] lg:grid-cols-3">
              {ENGAGE.map((e, i) => (
                <article
                  key={e.name}
                  className={`reveal reveal--up delay-${i + 1} group py-8 lg:py-10 transition-transform duration-300 hover:-translate-y-1 ${
                    i > 0 ? "border-t border-[rgba(253,253,248,0.25)] lg:border-t-0 lg:border-l lg:pl-10" : ""
                  } ${i < 2 ? "lg:pr-10" : ""}`}
                >
                  <div
                    className="font-head text-[clamp(2.25rem,4vw,3.75rem)] leading-none font-bold tracking-[-0.045em] transition-transform duration-300 group-hover:translate-x-1"
                    style={{ color: "var(--accent-loud)" }}
                  >
                    {e.time}
                  </div>
                  <h3 className="font-head mt-5 text-[1.5rem] leading-[1.1] font-semibold tracking-[-0.03em]">{e.name}</h3>
                  <p className="mt-2.5 max-w-[30ch] text-[15px] leading-[1.5] text-[#B7C7C0]">{e.line}</p>
                </article>
              ))}
            </div>

            <p className="reveal reveal--blur delay-3 font-head mt-6 border-t border-[rgba(253,253,248,0.25)] pt-5 text-[clamp(1rem,1.5vw,1.25rem)] font-medium tracking-[-0.02em]">
              Fixed scope, fixed price, weekly invoices, and no hourly billing
            </p>
          </div>
        </section>

        {/* CTA: full-bleed loud */}
        <section id="cta" className="on-loud bg-[var(--accent-loud)] py-16 sm:py-20 lg:py-24 text-[#050B09] transition-colors duration-300">
          <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
            <h2 className="reveal reveal--rise font-head max-w-[14ch] text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] font-extrabold tracking-[-0.045em]">
              Ready to scope a project?
            </h2>
            <div className="reveal reveal--up delay-1 mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="font-head max-w-[32ch] text-[clamp(1.15rem,1.75vw,1.5rem)] leading-[1.25] font-medium tracking-[-0.02em]">
                A 45 minute call. You leave with a one page scope, a fixed quote, and a delivery date
              </p>
              <a
                href="mailto:work.jawwadhussain@gmail.com?subject=Discovery%20call"
                className="btn-interactive inline-flex h-14 w-fit items-center gap-3 rounded-full bg-[#050B09] px-9 text-[17px] font-medium text-[#FDFDF8] hover:opacity-90 shadow-lg shadow-[#050B09]/15"
              >
                Book a discovery call
                <Arrow size={18} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
