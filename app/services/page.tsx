"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CapabilityDiagram, CARD_STYLES } from "@/components/CapabilityDiagram";

function Arrow({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type Category = "All" | "Agents" | "NLP" | "ML" | "Vision" | "Infra";

const CATEGORIES: Category[] = ["All", "Agents", "NLP", "ML", "Vision", "Infra"];

interface CapabilityItem {
  index: string;
  title: string;
  domain: string;
  categories: Category[];
  description: string;
  stack: string;
  specs: { term: string; value: string; highlight?: boolean }[];
}

const CAPABILITIES: CapabilityItem[] = [
  {
    index: "01",
    title: "Autonomous Agents",
    domain: "Agents",
    categories: ["Agents"],
    description:
      "Multi-step systems that decompose goals, call internal APIs, recover from schema errors, and verify their own output before committing actions.",
    stack: "Claude · LangGraph · Schema sandboxes · Human-in-the-loop routing",
    specs: [
      { term: "Tool calls", value: "Sub-200ms", highlight: true },
      { term: "Task success", value: "94.7%" },
      { term: "Uptime", value: "99.97%" },
    ],
  },
  {
    index: "02",
    title: "Conversational AI",
    domain: "NLP",
    categories: ["NLP", "Agents"],
    description:
      "Grounded multi-turn voice and chat assistants trained on your operational data, bounded by policy guardrails, and evaluated on resolution rate.",
    stack: "GPT-4 · Claude · WebSocket streaming · CRM handoff · RTL parity",
    specs: [
      { term: "P95 latency", value: "<150ms", highlight: true },
      { term: "Intent match", value: "96.2%" },
      { term: "Volume", value: "50K/day" },
    ],
  },
  {
    index: "03",
    title: "Predictive ML",
    domain: "Machine Learning",
    categories: ["ML"],
    description:
      "Forecasting, anomaly detection, and recommendation engines trained on your tabular and event streams with calibrated confidence intervals.",
    stack: "PyTorch · XGBoost · Automated feature stores · SHAP explainability",
    specs: [
      { term: "ROI lift", value: "2.3×", highlight: true },
      { term: "MAE reduction", value: "42%" },
      { term: "Scale", value: "1M/day" },
    ],
  },
  {
    index: "04",
    title: "RAG & Knowledge",
    domain: "Retrieval",
    categories: ["NLP", "ML"],
    description:
      "Hybrid lexical and semantic retrieval over millions of internal documents with page-level citations, role-based access control, and bounded hallucination.",
    stack: "pgvector · Pinecone · Layout-aware OCR · Cross-encoder reranking",
    specs: [
      { term: "Hallucination", value: "<1.2%", highlight: true },
      { term: "Recall@10", value: "97.1%" },
      { term: "Citations", value: "100%" },
    ],
  },
  {
    index: "05",
    title: "Computer Vision",
    domain: "Vision",
    categories: ["Vision", "ML"],
    description:
      "Detection, structured document OCR, and visual defect classification deployed on cloud GPU clusters or quantized for on-device edge runtimes.",
    stack: "PyTorch · YOLOv8 · ONNX · CoreML · INT8 quantization",
    specs: [
      { term: "Throughput", value: "60+ FPS", highlight: true },
      { term: "mAP@50", value: "91.8%" },
      { term: "Edge frame", value: "<16ms" },
    ],
  },
  {
    index: "06",
    title: "Evaluation Suites",
    domain: "Quality & CI",
    categories: ["ML", "Infra"],
    description:
      "Benchmarks, semantic drift monitoring, and CI/CD regression checks that gate every prompt, retrieval index, and model weight before release.",
    stack: "GitHub Actions · GitLab CI · Golden datasets · LLM-as-a-judge",
    specs: [
      { term: "Gate coverage", value: "100%", highlight: true },
      { term: "Suite runtime", value: "<5 min" },
      { term: "Drift reports", value: "Weekly" },
    ],
  },
  {
    index: "07",
    title: "MLOps & Infra",
    domain: "Infrastructure",
    categories: ["Infra"],
    description:
      "Deploy, autoscale, and observe across multi-cloud or private VPCs, managed via Terraform with hard token cost guardrails.",
    stack: "AWS · GCP · Azure · Kubernetes · Ray · vLLM · OpenTelemetry",
    specs: [
      { term: "Cost reduction", value: "53%", highlight: true },
      { term: "Cluster SLA", value: "99.97%" },
      { term: "IaC coverage", value: "100%" },
    ],
  },
  {
    index: "08",
    title: "Custom Builds",
    domain: "Bespoke",
    categories: ["Agents", "NLP", "ML", "Vision", "Infra"],
    description:
      "Bespoke neural architectures, LoRA and DPO fine-tunes on open weights, and proprietary pipelines when off-the-shelf models fall short.",
    stack: "Open-weight fine-tunes · Next.js & API product · Work-for-hire IP",
    specs: [
      { term: "Delivery", value: "6–12 wk", highlight: true },
      { term: "Client CSAT", value: "95%+" },
      { term: "Handover", value: "30 days" },
    ],
  },
];

const ENGAGEMENTS = [
  {
    num: "01",
    name: "Discovery sprint",
    time: "2 weeks",
    line: "For teams validating scope before commitment. Fixed price, a working prototype on your data, and a scoped follow-on plan.",
    deliverable: "Prototype · Benchmark baseline · Fixed quote",
    primary: false,
  },
  {
    num: "02",
    name: "Fixed-scope build",
    time: "6 to 12 weeks",
    line: "A complete production system shipped, instrumented, and documented. Weekly live demos, weekly invoices, and no surprises.",
    deliverable: "Production system · CI evals · 30-day support",
    primary: true,
  },
  {
    num: "03",
    name: "Retained pod",
    time: "Ongoing",
    line: "Embedded R&D capacity. 1 to 3 days a week of senior AI engineering for evaluation, fine-tuning, and incident response.",
    deliverable: "Senior engineers · Drift tuning · Model upgrades",
    primary: false,
  },
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? CAPABILITIES
      : CAPABILITIES.filter((item) => item.categories.includes(activeCategory));

  return (
    <>
      <Header />

      <main id="top">
        {/* HERO: full-bleed loud banner */}
        <section className="on-loud relative flex flex-col justify-between overflow-hidden bg-[var(--accent-loud)] pt-[140px] sm:pt-[152px] lg:pt-[164px] text-[#050B09] transition-colors duration-300">
          <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-10">
            {/* Index of the eight plates: each one jumps to its row below */}
            <nav aria-label="Jump to a discipline" className="absolute top-[-4px] right-10 hidden w-[clamp(480px,34vw,640px)] grid-cols-4 gap-3 lg:grid xl:gap-4">
              {CAPABILITIES.map((cap, n) => {
                const st = n === 0 ? { bg: "#050B09", ink: "#FDFDF8", hairline: false } : CARD_STYLES[n];
                return (
                  <a
                    key={cap.index}
                    href={`#cap-${cap.index}`}
                    aria-label={cap.title}
                    title={cap.title}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveCategory("All");
                      requestAnimationFrame(() =>
                        document.getElementById(`cap-${cap.index}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
                      );
                    }}
                    style={{ backgroundColor: st.bg, color: st.ink, ["--card-bg" as string]: st.bg }}
                    className={`cap-card is-visible group relative flex aspect-square w-full items-center justify-center rounded-[16px] ${n % 2 === 1 ? "mt-6" : ""} ${
                      st.hairline ? "border border-[rgba(253,253,248,0.14)]" : ""
                    }`}
                  >
                    <span className="font-mono-x absolute top-2.5 left-3 text-[11px] opacity-60 tabular-nums">{cap.index}</span>
                    <CapabilityDiagram index={n} height={72} center />
                  </a>
                );
              })}
            </nav>
            <h1 className="reveal-lines font-head text-[clamp(3.25rem,8.5vw,9rem)] leading-[1] font-semibold tracking-[-0.03em]">
              <span className="brk">Capability</span>
              <br />
              <span className="brk">catalog</span>
            </h1>

            <div className="mt-8 sm:mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="reveal reveal--up delay-1 font-head max-w-[34ch] text-[clamp(1.15rem,1.6vw,1.35rem)] leading-[1.4] font-medium text-[#050B09]/90">
                Eight production AI disciplines scoped at a fixed price, verified by automated evals, and handed over with full IP
              </p>
              <div className="reveal reveal--up delay-2 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="btn-interactive inline-flex h-12 items-center gap-2.5 rounded-full bg-[#050B09] px-6 text-[15px] font-medium text-[#FDFDF8] hover:opacity-90"
                >
                  Scope a project
                  <Arrow size={16} />
                </Link>
                <a
                  href="#catalog"
                  className="btn-interactive inline-flex h-12 items-center rounded-full border border-[#050B09] px-6 text-[15px] font-medium hover:bg-[#050B09] hover:text-[#FDFDF8]"
                >
                  Browse disciplines
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Stats Bar */}
          <div className="reveal reveal--up delay-3 relative mt-10 sm:mt-12 border-t border-[#050B09]/20 pb-8 sm:pb-10">
            <dl className="mx-auto grid max-w-[1440px] grid-cols-3 px-6 lg:px-10">
              {[
                ["8", "production disciplines"],
                ["<1.2%", "hallucination ceiling"],
                ["30 days", "post-launch support"],
              ].map(([v, l], i) => (
                <div key={l} className={`py-4 sm:py-5 ${i > 0 ? "border-l border-[#050B09]/20 pl-6 sm:pl-8" : ""}`}>
                  <dd className="font-head text-[clamp(1.5rem,3vw,2.5rem)] leading-none font-semibold tracking-[-0.03em] tabular-nums">
                    {v}
                  </dd>
                  <dt className="mt-1.5 text-[13px] sm:text-[14px] text-[#050B09]/75">{l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CAPABILITY LEDGER: Dark void surface (#050B09), exposed hairline rows */}
        <section id="catalog" className="bg-[#050B09] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-10">
              <h2 className="font-head text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                Eight disciplines, specified
              </h2>

              {/* Quiet Filter Bar */}
              <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter capabilities by domain">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat)}
                      className={`h-9 rounded-lg px-4 text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
                        active
                          ? "bg-[#FDFDF8] text-[#050B09]"
                          : "bg-[#091612] text-[#94A39C] hover:bg-[#10241E] hover:text-[#FDFDF8]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Architectural Ledger Rows */}
            <div className="border-t border-[rgba(253,253,248,0.12)]">
              {filtered.map((cap) => {
                const n = Number(cap.index) - 1;
                const st = CARD_STYLES[n];
                return (
                  <article
                    key={cap.index}
                    id={`cap-${cap.index}`}
                    style={{ scrollMarginTop: 112 }}
                    className="cap-card is-visible group grid grid-cols-1 gap-6 border-b border-[rgba(253,253,248,0.12)] py-6 sm:py-8 lg:grid-cols-12 lg:items-center lg:gap-8"
                  >
                    {/* Discipline plate: same diagram and color as its card on the landing page */}
                    <div
                      className="relative flex h-[160px] items-center justify-center rounded-[20px] lg:col-span-3"
                      style={{ backgroundColor: st.bg, color: st.ink, ["--card-bg" as string]: st.bg }}
                    >
                      <span className="font-mono-x absolute top-4 left-5 text-[12px] opacity-60 tabular-nums">{cap.index}</span>
                      <CapabilityDiagram index={n} height={112} center />
                    </div>

                    <div className="lg:col-span-5">
                      <p className="font-mono-x text-[12px] text-[#94A39C]">{cap.domain}</p>
                      <h3 className="font-head mt-1.5 text-[1.5rem] sm:text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                        {cap.title}
                      </h3>
                      <p className="mt-2 max-w-[48ch] text-[15px] leading-[1.6] text-[#94A39C]">{cap.description}</p>
                      <p className="font-mono-x mt-3 text-[12px] leading-[1.5] text-[#94A39C]/80">{cap.stack}</p>
                    </div>

                    <div className="flex flex-col gap-6 lg:col-span-4 lg:items-end">
                      <dl className="grid w-full grid-cols-3 gap-4 border-t border-[rgba(253,253,248,0.08)] pt-4 lg:border-t-0 lg:pt-0">
                        {cap.specs.map((sp) => (
                          <div key={sp.term}>
                            <dd
                              className="font-head text-[clamp(1.2rem,1.6vw,1.5rem)] leading-none font-semibold tracking-[-0.025em] whitespace-nowrap tabular-nums"
                              style={{ color: sp.highlight ? "var(--accent-loud)" : "#FDFDF8" }}
                            >
                              {sp.value}
                            </dd>
                            <dt className="mt-1.5 text-[12px] text-[#94A39C]">{sp.term}</dt>
                          </div>
                        ))}
                      </dl>
                      <Link
                        href={`/contact?service=${encodeURIComponent(cap.title)}`}
                        className="inline-flex items-center gap-2 text-[14px] font-medium text-[#94A39C] transition-colors duration-150 group-hover:text-[#FDFDF8]"
                      >
                        Scope this build
                        <Arrow size={15} className="transition-transform duration-150 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ENGAGEMENT MODELS: Forest surface step (#0D3B2E) with balanced equal panels */}
        <section id="engagement" className="border-t border-[rgba(253,253,248,0.12)] bg-[#0D3B2E] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <h2 className="font-head text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
              Three ways to work together
            </h2>

            <div className="mt-8 sm:mt-10 grid grid-cols-1 border-t border-l border-[rgba(253,253,248,0.14)] bg-[#050B09]/30 lg:grid-cols-3">
              {ENGAGEMENTS.map((e) => (
                <article
                  key={e.name}
                  className="fill-hover flex min-h-[220px] sm:min-h-[230px] flex-col justify-between border-r border-b border-[rgba(253,253,248,0.14)] p-6 sm:p-7 transition-colors duration-150 hover:bg-[#050B09]/50"
                >
                  <div>
                    <div
                      className={`font-head text-[1.45rem] sm:text-[1.65rem] leading-none font-semibold tracking-[-0.025em] tabular-nums ${
                        e.primary ? "text-[var(--accent-loud)]" : "text-[#FDFDF8]"
                      }`}
                    >
                      {e.time}
                    </div>
                    <h3 className="font-head mt-2.5 text-[15px] sm:text-[16px] font-semibold tracking-[-0.02em] text-[#FDFDF8]">
                      {e.name}
                    </h3>
                    <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.55] text-[#94A39C]">
                      {e.line}
                    </p>
                  </div>

                  <div className="font-mono-x mt-5 border-t border-[rgba(253,253,248,0.12)] pt-3 text-[12px] text-[#7E968B]">
                    {e.deliverable}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 sm:mt-10 flex flex-col gap-4 border-t border-[rgba(253,253,248,0.14)] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono-x text-[13px] sm:text-[13.5px] text-[#FDFDF8]/80">
                Fixed scope, fixed price, weekly invoices, and no hourly billing
              </p>
              <Link
                href="/contact"
                className="btn-interactive inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full bg-[#FDFDF8] px-6 text-[14px] font-medium text-[#050B09] transition-opacity duration-150 hover:opacity-90"
              >
                Book a discovery call
                <Arrow size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
