"use client";

import React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import BuiltWithSection from "@/components/BuiltWithSection";
import { WorkDiagram, CARD_STYLES } from "@/components/CapabilityDiagram";

function Arrow({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const CASE_STUDIES = [
  {
    num: "01",
    title: "Wellbeing Wizard",
    domain: "EdTech",
    metric: "120K",
    label: "active users",
    status: "Live, v3",
    description:
      "Adaptive multi-agent tutoring pipeline delivering personalized curriculum paths with bounded hallucination and real-time student evaluation.",
    stack: "Python · LangGraph · React · FastAPI · PostgreSQL",
    highlights: ["Sub-200ms tool response", "99.98% uptime · 12 terms", "SOC 2 Type II"],
  },
  {
    num: "02",
    title: "Public Affairs Intelligence Platform",
    domain: "GovTech",
    metric: "2.4M",
    label: "docs indexed",
    status: "Live, v2",
    description:
      "Large-scale semantic search, entity linking, and automated policy extraction engine tracking municipal and federal legislative changes.",
    stack: "PyTorch · pgvector · TypeScript · Next.js · AWS",
    highlights: ["<1.2% retrieval hallucination", "Automated daily ingestion", "Role-based access"],
  },
  {
    num: "03",
    title: "Healthcare Systems of Patient Flow",
    domain: "Healthcare",
    metric: "Real-time",
    label: "event delivery",
    status: "Live",
    description:
      "Sub-second patient routing telemetry and bed availability forecasting for multi-hospital networks with strict HIPAA compliance.",
    stack: "Go · Docker · AWS · Node.js · WebSockets",
    highlights: ["HIPAA & BAA signed", "Zero third-party data egress", "Continuous drift alerts"],
  },
  {
    num: "04",
    title: "Hoopoe",
    domain: "Books & Community",
    metric: "140+",
    label: "API endpoints",
    status: "Web and Native",
    description:
      "Global literary discovery engine, social graph, and intelligent reading assistant operating concurrently across web and native mobile clients.",
    stack: "Swift · Next.js · Python · Redis · AWS",
    highlights: ["On-device CoreML inference", "Multi-region sync", "Streaming responses"],
  },
  {
    num: "05",
    title: "iSMS Report Hub",
    domain: "Education",
    metric: "30",
    label: "field types",
    status: "4 AI subsystems",
    description:
      "Automated assessment generation, OCR transcript parsing, and longitudinal student progress benchmarking across institutional districts.",
    stack: "TensorFlow · Python · React · Docker · GCP",
    highlights: ["Automated grading validation", "Batch OCR processing", "Compliance runbooks"],
  },
];

export default function WorkPage() {
  return (
    <>
      <Header />

      <main id="top">
        {/* HERO: full-bleed loud banner */}
        <section className="on-loud relative flex flex-col justify-between overflow-hidden bg-[var(--accent-loud)] pt-[140px] sm:pt-[152px] lg:pt-[164px] text-[#050B09] transition-colors duration-300">
          <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-10">
            {/* Staggered case-study plate index */}
            <nav aria-label="Jump to a deployment" className="absolute top-[-8px] right-10 hidden w-[clamp(440px,32vw,580px)] grid-cols-3 gap-3 lg:grid">
              {CASE_STUDIES.map((cs, n) => {
                const st = n === 0 ? { bg: "#050B09", ink: "#FDFDF8", hairline: false } : CARD_STYLES[n];
                return (
                  <a
                    key={cs.num}
                    href={`#case-${cs.num}`}
                    aria-label={cs.title}
                    title={cs.title}
                    style={{ backgroundColor: st.bg, color: st.ink, ["--card-bg" as string]: st.bg }}
                    className={`cap-card is-visible group relative flex h-[112px] w-full items-center justify-center rounded-[16px] ${n % 2 === 1 ? "mt-4" : ""} ${
                      st.hairline ? "border border-[rgba(253,253,248,0.14)]" : ""
                    }`}
                  >
                    <span className="font-mono-x absolute top-2.5 left-3 text-[11px] opacity-60 tabular-nums">{cs.num}</span>
                    <span className="font-mono-x absolute bottom-2.5 right-3 text-[10px] opacity-65 tabular-nums">{cs.metric}</span>
                    <WorkDiagram index={n} height={60} center />
                  </a>
                );
              })}
              <a
                href="#built-with"
                aria-label="Explore stack"
                style={{ backgroundColor: "#CEF302", color: "#050B09", ["--card-bg" as string]: "#CEF302" }}
                className="cap-card is-visible group relative mt-4 flex h-[112px] w-full flex-col justify-between rounded-[16px] border border-[#050B09]/15 p-3.5"
              >
                <span className="font-mono-x text-[11px] opacity-60">Stack</span>
                <div>
                  <div className="font-head text-[1.35rem] leading-none font-semibold tracking-[-0.03em] tabular-nums">12+</div>
                  <div className="mt-1 text-[11px] opacity-75">runtimes live</div>
                </div>
              </a>
            </nav>

            <h1 className="reveal-lines font-head text-[clamp(3.25rem,8.5vw,9rem)] leading-[1] font-semibold tracking-[-0.03em]">
              <span className="brk">Systems</span>
              <br />
              <span className="brk">shipped</span>
            </h1>

            <div className="mt-10 sm:mt-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="reveal reveal--up delay-1 font-head max-w-[34ch] text-[clamp(1.15rem,1.6vw,1.35rem)] leading-[1.4] font-medium text-[#050B09]/90">
                30+ production systems built, verified, and operated under real enterprise SLAs
              </p>
              <div className="reveal reveal--up delay-2 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="btn-interactive inline-flex h-12 items-center gap-2.5 rounded-full bg-[#050B09] px-6 text-[15px] font-medium text-[#FDFDF8] hover:opacity-90"
                >
                  Scope your build
                  <Arrow size={16} />
                </Link>
                <a
                  href="#case-studies"
                  className="btn-interactive inline-flex h-12 items-center rounded-full border border-[#050B09] px-6 text-[15px] font-medium hover:bg-[#050B09] hover:text-[#FDFDF8]"
                >
                  Browse deployments
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Stats Bar */}
          <div className="reveal reveal--up delay-3 relative mt-10 sm:mt-12 border-t border-[#050B09]/20 pb-8 sm:pb-10">
            <dl className="mx-auto grid max-w-[1440px] grid-cols-3 px-6 lg:px-10">
              {[
                ["30+", "systems live"],
                ["99.97%", "uptime SLA"],
                ["<200ms", "tool call latency"],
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

        {/* VERIFIED DEPLOYMENTS LEDGER: matches /services plate rows */}
        <section id="case-studies" className="bg-[#050B09] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between pb-10">
              <div>
                <p className="font-mono-x text-[12px] text-[#94A39C]">Case studies in production</p>
                <h2 className="font-head mt-1.5 text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                  Verified production deployments
                </h2>
              </div>
              <p className="max-w-[42ch] text-[14px] leading-[1.5] text-[#94A39C]">
                Operated under mutual NDA. Real uptime, measured latency, and code owned 100% by the client
              </p>
            </div>

            <div className="border-t border-[rgba(253,253,248,0.12)]">
              {CASE_STUDIES.map((item, idx) => {
                const st = CARD_STYLES[idx];
                return (
                  <article
                    key={item.num}
                    id={`case-${item.num}`}
                    style={{ scrollMarginTop: 112 }}
                    className="cap-card is-visible group grid grid-cols-1 gap-6 border-b border-[rgba(253,253,248,0.12)] py-7 sm:py-9 lg:grid-cols-12 lg:items-center lg:gap-8"
                  >
                    {/* Case study diagram plate */}
                    <div
                      className={`relative flex h-[168px] items-center justify-center rounded-[20px] lg:col-span-3 ${
                        st.hairline ? "border border-[rgba(253,253,248,0.14)]" : ""
                      }`}
                      style={{ backgroundColor: st.bg, color: st.ink, ["--card-bg" as string]: st.bg }}
                    >
                      <span className="font-mono-x absolute top-4 left-5 text-[12px] opacity-60 tabular-nums">{item.num}</span>
                      <span className="font-mono-x absolute top-4 right-5 text-[11px] opacity-65">{item.status}</span>
                      <WorkDiagram index={idx} height={112} center />
                    </div>

                    {/* Title, Description, Highlights & Stack */}
                    <div className="lg:col-span-6">
                      <p className="font-mono-x text-[12px] text-[#94A39C]">{item.domain}</p>
                      <h3 className="font-head mt-1.5 text-[1.5rem] sm:text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-[54ch] text-[15px] leading-[1.6] text-[#94A39C]">
                        {item.description}
                      </p>
                      <div className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-[#FDFDF8]/85">
                        {item.highlights.map((h) => (
                          <span key={h} className="inline-flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-loud)]" />
                            {h}
                          </span>
                        ))}
                      </div>
                      <p className="font-mono-x mt-3 text-[12px] leading-[1.5] text-[#94A39C]/80">
                        {item.stack}
                      </p>
                    </div>

                    {/* Primary figure + action */}
                    <div className="flex flex-row items-end justify-between border-t border-[rgba(253,253,248,0.08)] pt-4 lg:col-span-3 lg:flex-col lg:items-end lg:justify-between lg:gap-6 lg:border-t-0 lg:pt-0">
                      <div className="lg:text-right">
                        <div
                          className="font-head text-[clamp(2rem,3.2vw,3rem)] leading-none font-semibold tracking-[-0.03em] whitespace-nowrap tabular-nums"
                          style={{ color: "var(--accent-loud)" }}
                        >
                          {item.metric}
                        </div>
                        <div className="mt-1.5 text-[13px] text-[#94A39C]">{item.label}</div>
                      </div>

                      <Link
                        href={`/contact?project=${encodeURIComponent(item.title)}`}
                        className="inline-flex items-center gap-2 text-[14px] font-medium text-[#94A39C] transition-colors duration-150 group-hover:text-[#FDFDF8]"
                      >
                        Scope a similar system
                        <Arrow size={15} className="transition-transform duration-150 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* BUILT WITH SECTION */}
        <div id="built-with" className="border-t border-[rgba(253,253,248,0.12)] bg-[#050B09]">
          <BuiltWithSection />
        </div>

        {/* CTA Bar */}
        <section className="border-t border-[rgba(253,253,248,0.12)] bg-[#050B09] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-head text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                Ready to ship a production system?
              </h2>
              <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.6] text-[#94A39C]">
                A 45 minute discovery call. You leave with a one page scope, a fixed quote, and a delivery date
              </p>
            </div>
            <Link
              href="/contact"
              className="btn-interactive inline-flex h-12 w-fit shrink-0 items-center gap-2.5 rounded-full bg-[var(--accent-loud)] px-7 text-[15px] font-medium text-[#050B09] hover:opacity-90"
            >
              Book a discovery call
              <Arrow size={16} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
