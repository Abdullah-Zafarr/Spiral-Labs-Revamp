"use client";

import React, { useState } from "react";

type Accent = "jade" | "punk" | "gold";
const ACCENTS: Accent[] = ["jade", "punk", "gold"];
const ACCENT_HEX: Record<Accent, string> = {
  jade: "#60FD60",
  punk: "#CEF302",
  gold: "#ECB159",
};

const CAPABILITIES = [
  { n: "01", title: "Autonomous Agents", line: "Multi-step systems that plan, call tools, and verify their own output.", metric: "Sub-200ms", label: "Tool calls", stack: "Claude · LangGraph" },
  { n: "02", title: "Conversational AI", line: "Grounded multi-turn assistants, trained on your data and evaluated on your metrics.", metric: "<150ms", label: "P95 latency", stack: "GPT-4 · Claude" },
  { n: "03", title: "Predictive ML", line: "Forecasting, anomaly detection, and recommendation engines on your data.", metric: "2.3×", label: "ROI lift", stack: "PyTorch · XGBoost" },
  { n: "04", title: "RAG & Knowledge", line: "Retrieval-augmented answers with citations and bounded hallucination.", metric: "<1.2%", label: "Hallucination", stack: "pgvector · Pinecone" },
  { n: "05", title: "Computer Vision", line: "Detection, OCR, and classification, in the cloud or on-device.", metric: "60+ FPS", label: "Throughput", stack: "PyTorch · YOLOv8" },
  { n: "06", title: "Evaluation Suites", line: "Benchmarks, drift monitoring, and CI/CD checks for every model you ship.", metric: "End-to-end", label: "Coverage", stack: "GitHub · GitLab" },
  { n: "07", title: "MLOps & Infra", line: "Deploy, scale, observe. Multi-cloud, IaC-managed, with cost guardrails.", metric: "K8s · Ray", label: "Orchestration", stack: "AWS · GCP · Azure" },
  { n: "08", title: "Custom Builds", line: "Bespoke architectures, fine-tunes, and proprietary pipelines.", metric: "95%+", label: "CSAT", stack: "6–12 wk · 30-day handover" },
];

const WORK = [
  { n: "01", title: "Wellbeing Wizard", domain: "EdTech", metric: "120K", label: "active users", status: "Live · v3" },
  { n: "02", title: "Public Affairs Intelligence Platform", domain: "GovTech", metric: "2.4M", label: "docs indexed", status: "Live · v2" },
  { n: "03", title: "Healthcare Systems of Patient Flow", domain: "Healthcare", metric: "Real-time", label: "event delivery", status: "Live" },
  { n: "04", title: "Hoopoe", domain: "Books & Community", metric: "140+", label: "API endpoints", status: "Web + Native" },
  { n: "05", title: "iSMS · Report Hub", domain: "Education", metric: "30", label: "field types", status: "4 AI subsystems" },
];

const ENGAGE = [
  { name: "Discovery sprint", time: "2 weeks", line: "Fixed price, a working prototype, and a scoped plan." },
  { name: "Fixed-scope build", time: "6–12 weeks", line: "A production system, with weekly demos and weekly invoices." },
  { name: "Retained pod", time: "Ongoing", line: "1–3 days a week of senior AI engineering." },
];

const NAV: { label: string; href: string; chevron?: boolean }[] = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#footer" },
  { label: "Why us", href: "#engage", chevron: true },
  { label: "FAQ", href: "#footer" },
  { label: "Join us", href: "#footer", chevron: true },
];

function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 4.5 6 7.5l3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Mark() {
  return (
    <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-[12px] bg-[#032D42]/90 border border-[#2D9C57]/40 shadow-sm transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
      <img
        src="/icon.png"
        alt="Spiral Lab"
        width={28}
        height={28}
        className="h-7 w-7 object-contain"
      />
    </span>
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

function SparkleStar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0 C12 7, 17 12, 24 12 C17 12, 12 17, 12 24 C12 17, 7 12, 0 12 C7 12, 12 7, 12 0 Z" />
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
    <div className="relative pointer-events-none select-none w-[360px] h-[360px] xl:w-[420px] xl:h-[420px] flex items-center justify-center">
      {/* Bottom right green ambient torus/sphere */}
      <div className="absolute -bottom-8 -right-4 w-40 h-40 xl:w-48 xl:h-48 rounded-full bg-[radial-gradient(circle_at_30%_30%,#288062,#0E382A_60%,#041610)] shadow-2xl opacity-85" />

      {/* 3D Tilted Metallic Lightning Tile */}
      <div className="relative z-10 [perspective:1000px]">
        {/* Glowing orbital ring */}
        <svg
          viewBox="0 0 460 460"
          className="absolute -inset-16 w-[440px] xl:w-[500px] h-[440px] xl:h-[500px] pointer-events-none -top-10 -left-10 z-20"
          fill="none"
        >
          <ellipse
            cx="230"
            cy="230"
            rx="180"
            ry="75"
            transform="rotate(-24 230 230)"
            stroke="var(--accent-loud)"
            strokeWidth="5"
            strokeLinecap="round"
            className="opacity-95"
          />
        </svg>

        {/* The 3D Tile */}
        <div
          className="relative w-56 h-56 xl:w-64 xl:h-64 rounded-[32px] xl:rounded-[38px] flex items-center justify-center"
          style={{
            transform: "rotateX(20deg) rotateY(-22deg) rotateZ(10deg)",
            background: "linear-gradient(145deg, #1D5443 0%, #092B21 45%, #041611 100%)",
            boxShadow:
              "-18px 26px 45px rgba(0, 0, 0, 0.45), inset 2px 2px 3px rgba(255, 255, 255, 0.35), inset -3px -3px 5px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(96, 253, 96, 0.3)",
          }}
        >
          <div className="absolute inset-2 rounded-[26px] xl:rounded-[32px] border border-white/10 pointer-events-none" />

          {/* Lightning Bolt Emboss */}
          <svg
            viewBox="0 0 100 120"
            className="w-28 h-28 xl:w-32 xl:h-32 text-[var(--accent-loud)] filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
            fill="currentColor"
          >
            <path d="M58 8 L18 64 L50 64 L42 112 L82 52 L50 52 Z" />
          </svg>
        </div>
      </div>

      {/* Sparkle Star 1 */}
      <div className="absolute bottom-6 left-2 z-30 text-[#050B09]">
        <SparkleStar className="w-6 h-6 xl:w-7 xl:h-7" />
      </div>

      {/* Sparkle Star 2 */}
      <div className="absolute top-28 -right-4 z-30 text-[#050B09]">
        <SparkleStar className="w-6 h-6 xl:w-7 xl:h-7" />
      </div>

      {/* Curly Doodle Arrow */}
      <div className="absolute bottom-12 -right-8 z-30 text-[#050B09] rotate-[10deg]">
        <CurlyDoodleArrow className="w-10 h-14 xl:w-12 xl:h-16" />
      </div>
    </div>
  );
}



export default function Page() {
  const [accent, setAccent] = useState<Accent>("jade");
  const nextAccent = () =>
    setAccent(ACCENTS[(ACCENTS.indexOf(accent) + 1) % ACCENTS.length]);

  return (
    <div data-accent={accent} className="min-h-screen bg-[#050B09] text-[#FDFDF8]">
      {/* NAV: floating pill */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between rounded-[34px] border border-[rgba(253,253,248,0.16)] bg-[#0A1D17]/90 pr-2 pl-3 backdrop-blur-md">
          <a href="#top" aria-label="Spiral Lab home" className="flex items-center gap-3 group">
            <Mark />
            <span className="font-head text-[17px] font-semibold tracking-normal text-[#FDFDF8] transition-colors group-hover:text-[var(--accent-loud)]">
              Spiral Lab
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[15px] font-medium text-[#A9B8B1] transition-colors duration-150 hover:text-[#FDFDF8]"
              >
                {item.label}
                {item.chevron && <Chevron />}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={nextAccent}
              aria-label={`Accent color: ${accent}. Click to switch.`}
              title="Switch accent color"
              className="relative hidden h-10 w-[72px] items-center rounded-full border border-[rgba(253,253,248,0.1)] bg-[#12302A] p-1 sm:flex"
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#050B09] transition-transform duration-200"
                style={{
                  backgroundColor: ACCENT_HEX[accent],
                  transform: `translateX(${ACCENTS.indexOf(accent) * 12}px)`,
                  transitionTimingFunction: "var(--ease)",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                  <path d="M11.5 8.6A5 5 0 0 1 5.4 2.5a5 5 0 1 0 6.1 6.1Z" />
                </svg>
              </span>
            </button>
            <a
              href="#cta"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#EEF1EC] px-6 text-[16px] font-medium text-[#050B09] transition-colors duration-150 hover:bg-[var(--accent-loud)]"
            >
              Get in touch
              <Arrow />
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO: full-bleed loud */}
        <section
          className="on-loud hero-viewport relative flex flex-col justify-between overflow-hidden bg-[var(--accent-loud)] pt-[156px] sm:pt-[168px] lg:pt-[176px] text-[#050B09]"
          style={{ minHeight: "100dvh" }}
        >
          <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />

          {/* Right-side 3D composition: Pure code 3D Tile, glowing orbital ring, orbs, sparkles & arrow */}
          <div className="pointer-events-none absolute top-20 right-4 xl:right-16 hidden lg:flex items-center justify-center z-10 select-none">
            <Hero3DVisual />
          </div>

          <div className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-10 z-20">
            {/* Headline with chunky # doodle, 3 radiance burst rays, and dynamic swoosh */}
            <div className="relative inline-block">
              {/* # Doodle */}
              <HashDoodle className="pointer-events-none absolute -top-8 -left-6 sm:-top-10 sm:-left-10 lg:-top-14 lg:-left-14 w-12 h-12 sm:w-16 sm:h-16 lg:w-22 lg:h-22 -rotate-12 text-[#050B09]" />

              <h1 className="font-head text-[clamp(3.75rem,8.5vw,8.5rem)] leading-[0.88] font-extrabold tracking-[-0.05em] text-[#050B09]">
                Every{" "}
                <span className="relative inline-block">
                  system,
                  {/* 3 Radiance Burst Rays above 'system,' */}
                  <BurstRays className="pointer-events-none absolute -top-6 sm:-top-8 lg:-top-10 right-0 sm:right-1 w-7 h-7 sm:w-9 sm:h-9 lg:w-11 lg:h-11 text-[#050B09]" />
                  {/* Dynamic tapered swoosh under 'system,' */}
                  <TitleSwoosh className="pointer-events-none absolute -bottom-3 sm:-bottom-4 lg:-bottom-5 left-1 sm:left-3 w-40 sm:w-60 lg:w-80 h-5 sm:h-7 text-[#050B09]" />
                </span>
                <br />
                shipped.
              </h1>
            </div>

            {/* Subtitle with [AI,] pill badge */}
            <div className="mt-8 sm:mt-10 max-w-xl">
              <p className="font-head text-[clamp(1.2rem,1.8vw,1.65rem)] leading-[1.25] font-medium tracking-[-0.02em] text-[#050B09]">
                Production{" "}
                <span className="inline-block rounded-md bg-[#050B09]/15 px-2 py-0.5 font-bold text-[#050B09]">
                  AI,
                </span>{" "}
                built and kept live.
              </p>

              {/* CTAs: Book a call with live dot + See capabilities */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#cta"
                  className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#050B09] px-8 text-[16px] sm:text-[17px] font-medium text-[#FDFDF8] transition-opacity duration-150 hover:opacity-85 shadow-lg shadow-[#050B09]/20"
                >
                  Book a call
                  <Arrow size={18} />
                </a>
                <a
                  href="#capabilities"
                  className="inline-flex h-14 items-center rounded-full border border-[#050B09] px-8 text-[16px] sm:text-[17px] font-medium text-[#050B09] transition-colors duration-150 hover:bg-[#050B09] hover:text-[#FDFDF8]"
                >
                  See capabilities
                </a>
              </div>
            </div>
          </div>

          {/* Frosted Glass Floating Stats Bar */}
          <div className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-10 z-20 pb-8 sm:pb-10">
            <div className="rounded-[24px] sm:rounded-[28px] bg-[rgba(253,253,248,0.22)] backdrop-blur-md border border-[rgba(253,253,248,0.35)] shadow-xl shadow-[#050B09]/5 p-4 sm:p-6 lg:p-7">
              <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0">
                {/* 99.97% uptime */}
                <div className="flex items-center gap-4 sm:gap-5 md:pr-6">
                  <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-[#050B09] text-[var(--accent-loud)] shadow-md">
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
                <div className="flex items-center gap-4 sm:gap-5 md:border-l md:border-[#050B09]/15 md:px-6 lg:px-8">
                  <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-[#050B09] text-[var(--accent-loud)] shadow-md">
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
                <div className="flex items-center gap-4 sm:gap-5 md:border-l md:border-[#050B09]/15 md:pl-6 lg:pl-8">
                  <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-[#050B09] text-[var(--accent-loud)] shadow-md">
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
        <section id="capabilities" className="bg-[#050B09] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
            <h2 className="font-head max-w-[14ch] text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.045em]">
              Eight disciplines<span style={{ color: "var(--accent-loud)" }}>.</span>
            </h2>

            <div className="mt-12 grid grid-cols-1 border-t border-l border-[rgba(253,253,248,0.14)] md:grid-cols-2 xl:grid-cols-4">
              {CAPABILITIES.map((c) => (
                <article
                  key={c.n}
                  className="fill-hover flex min-h-[290px] flex-col justify-between border-r border-b border-[rgba(253,253,248,0.14)] p-6"
                >
                  <div>
                    <span className="font-mono-x muted text-[13px] text-[#94A39C]">{c.n}</span>
                    <h3 className="font-head mt-4 text-[1.5rem] leading-[1.1] font-semibold tracking-[-0.03em]">
                      {c.title}
                    </h3>
                    <p className="muted mt-2.5 max-w-[30ch] text-[14px] leading-[1.5] text-[#94A39C]">{c.line}</p>
                  </div>
                  <div className="mt-6">
                    <div className="pop font-head text-[clamp(1.75rem,2.5vw,2.25rem)] leading-none font-bold tracking-[-0.04em] tabular-nums">
                      {c.metric}
                    </div>
                    <div className="muted mt-1.5 text-[12px] text-[#94A39C]">{c.label}</div>
                    <div className="font-mono-x muted mt-4 border-t border-current/20 pt-2.5 text-[11px] text-[#94A39C]">
                      {c.stack}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WORK: paper */}
        <section id="work" className="on-paper bg-[#FDFDF8] py-16 sm:py-20 lg:py-24 text-[#050B09]">
          <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
            <h2 className="font-head text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.045em]">
              Selected work
            </h2>
            <p className="mt-3 text-[16px] text-[#050B09]/70">Live in production. Metrics shared under NDA.</p>

            <div className="mt-10 border-t border-[#050B09]/80">
              {WORK.map((w) => (
                <article
                  key={w.n}
                  className="fill-hover grid grid-cols-1 items-center gap-3 border-b border-[#050B09]/20 px-2 py-6 sm:px-4 lg:grid-cols-12"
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
                  <div className="font-mono-x text-[12px] text-[#050B09]/65 lg:col-span-1 lg:text-right">{w.status}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ENGAGE: forest */}
        <section id="engage" className="bg-[#0D3B2E] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
            <h2 className="font-head max-w-[14ch] text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.045em]">
              Three ways to work together
            </h2>

            <div className="mt-12 grid grid-cols-1 border-t border-[rgba(253,253,248,0.25)] lg:grid-cols-3">
              {ENGAGE.map((e, i) => (
                <article
                  key={e.name}
                  className={`py-8 lg:py-10 ${i > 0 ? "border-t border-[rgba(253,253,248,0.25)] lg:border-t-0 lg:border-l lg:pl-10" : ""} ${i < 2 ? "lg:pr-10" : ""}`}
                >
                  <div
                    className="font-head text-[clamp(2.25rem,4vw,3.75rem)] leading-none font-bold tracking-[-0.045em]"
                    style={{ color: "var(--accent-loud)" }}
                  >
                    {e.time}
                  </div>
                  <h3 className="font-head mt-5 text-[1.5rem] leading-[1.1] font-semibold tracking-[-0.03em]">{e.name}</h3>
                  <p className="mt-2.5 max-w-[30ch] text-[15px] leading-[1.5] text-[#B7C7C0]">{e.line}</p>
                </article>
              ))}
            </div>

            <p className="font-head mt-6 border-t border-[rgba(253,253,248,0.25)] pt-5 text-[clamp(1rem,1.5vw,1.25rem)] font-medium tracking-[-0.02em]">
              Fixed scope · fixed price · weekly invoices · no hourly billing
            </p>
          </div>
        </section>

        {/* CTA: full-bleed loud */}
        <section id="cta" className="on-loud bg-[var(--accent-loud)] py-16 sm:py-20 lg:py-24 text-[#050B09]">
          <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
            <h2 className="font-head max-w-[14ch] text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] font-extrabold tracking-[-0.045em]">
              Ready to scope a project?
            </h2>
            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="font-head max-w-[32ch] text-[clamp(1.15rem,1.75vw,1.5rem)] leading-[1.25] font-medium tracking-[-0.02em]">
                A 45-minute call. You leave with a one-page scope, a fixed quote, and a delivery date.
              </p>
              <a
                href="mailto:work.jawwadhussain@gmail.com?subject=Discovery%20call"
                className="inline-flex h-14 w-fit items-center gap-3 rounded-full bg-[#050B09] px-9 text-[17px] font-medium text-[#FDFDF8] transition-opacity duration-150 hover:opacity-85"
              >
                Book a discovery call
                <Arrow size={18} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="footer" className="overflow-hidden bg-[#050B09] pt-14 sm:pt-16">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-[rgba(253,253,248,0.14)] pb-14 lg:grid-cols-4">
            <div>
              <h3 className="text-[13px] text-[#94A39C]">Studio</h3>
              <p className="mt-3 text-[16px] leading-[1.5]">Lahore, Punjab, Pakistan</p>
              <a href="tel:+923045480586" className="font-mono-x mt-1 inline-block text-[14px] text-[#94A39C] transition-colors duration-150 hover:text-[var(--accent-loud)]">
                +92 304 548 0586
              </a>
            </div>
            <div>
              <h3 className="text-[13px] text-[#94A39C]">Office</h3>
              <p className="mt-3 text-[16px] leading-[1.5]">30 N Gould St #34523, Sheridan, WY 82801</p>
              <a href="tel:+13070000000" className="font-mono-x mt-1 inline-block text-[14px] text-[#94A39C] transition-colors duration-150 hover:text-[var(--accent-loud)]">
                +1 (307) 000-0000
              </a>
            </div>
            <div>
              <h3 className="text-[13px] text-[#94A39C]">Hours</h3>
              <p className="mt-3 text-[16px] leading-[1.5]">Mon–Fri · 10:00a–7:00p PKT</p>
              <p className="mt-1 text-[14px] text-[#94A39C]">Reply within 24 hours</p>
            </div>
            <div>
              <h3 className="text-[13px] text-[#94A39C]">Write to us</h3>
              <a
                href="mailto:work.jawwadhussain@gmail.com"
                className="mt-3 inline-block text-[16px] break-all underline decoration-[var(--accent-loud)] decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-loud)]"
              >
                work.jawwadhussain@gmail.com
              </a>
              <div className="mt-4 flex items-center gap-2.5">
                <a
                  href="https://www.linkedin.com/company/spiral-lab1/posts/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(253,253,248,0.14)] bg-[#091612] text-[#FDFDF8] transition-all duration-150 hover:scale-105 hover:border-[var(--accent-loud)] hover:bg-[var(--accent-loud)] hover:text-[#050B09]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (formerly Twitter)"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(253,253,248,0.14)] bg-[#091612] text-[#FDFDF8] transition-all duration-150 hover:scale-105 hover:border-[var(--accent-loud)] hover:bg-[var(--accent-loud)] hover:text-[#050B09]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(253,253,248,0.14)] bg-[#091612] text-[#FDFDF8] transition-all duration-150 hover:scale-105 hover:border-[var(--accent-loud)] hover:bg-[var(--accent-loud)] hover:text-[#050B09]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2 text-[15px]">
              {["Capabilities", "Work", "Engagement", "FAQ", "Contact"].map((l) => (
                <a key={l} href={l === "Work" ? "#work" : l === "Capabilities" ? "#capabilities" : l === "Engagement" ? "#engage" : "#cta"} className="inline-flex h-8 items-center text-[#94A39C] transition-colors duration-150 hover:text-[var(--accent-loud)]">
                  {l}
                </a>
              ))}
            </nav>
            <p className="max-w-[56ch] text-[13px] leading-[1.5] text-[#94A39C]">
              Every engagement is under mutual NDA. Code, weights, and model artifacts are work-for-hire, owned by you.
            </p>
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="select-none overflow-hidden px-4 pt-6 pb-8 sm:pt-8 sm:pb-12" aria-hidden="true">
          <div className="font-head mx-auto max-w-[1240px] text-center text-[clamp(3.5rem,11.5vw,13rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-[var(--accent-loud)]">
            Spiral Lab
          </div>
        </div>
      </footer>
    </div>
  );
}
