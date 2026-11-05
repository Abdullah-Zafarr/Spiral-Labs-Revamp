"use client";

import React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import BuiltWithSection from "@/components/BuiltWithSection";

function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LoopArrowTop({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 130"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`draw-path ${className}`}
      aria-hidden="true"
    >
      <path d="M75 18 C30 8, 12 40, 25 75 C35 105, 82 105, 85 65 C88 28, 45 42, 38 68 C35 80, 42 100, 52 118" />
      <path d="M40 106 L52 118 L64 104" />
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
    stack: "Python, LangGraph, React, FastAPI, PostgreSQL",
    highlights: ["Sub-200ms tool response time", "99.98% uptime across 12 academic terms", "SOC 2 Type II compliant"],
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
    stack: "PyTorch, pgvector, TypeScript, Next.js, AWS",
    highlights: ["<1.2% hallucination rate on retrieval", "Automated daily ingestion pipelines", "Role-based classification"],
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
    stack: "Go, Docker, AWS, Node.js, WebSockets",
    highlights: ["HIPAA and BAA signed environment", "Zero data egress to third-party APIs", "Continuous drift monitoring"],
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
    stack: "Swift, Next.js, Python, Redis, AWS",
    highlights: ["On-device CoreML offline inferencing", "Multi-region synchronization", "Low-latency streaming responses"],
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
    stack: "TensorFlow, Python, React, Docker, GCP",
    highlights: ["Automated grading validation", "Batch OCR document processing", "Export-ready compliance runbooks"],
  },
];

export default function WorkPage() {
  return (
    <>
      <Header />

      <main id="top">
        {/* HERO: full-bleed signature loud banner */}
        <section className="on-loud hero-viewport relative flex flex-col justify-between overflow-hidden bg-[var(--accent-loud)] pt-[140px] sm:pt-[152px] lg:pt-[164px] text-[#050B09] transition-colors duration-300">
          <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
          
          <div className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-10">
            {/* Top-Right Loop Arrow */}
            <div className="pointer-events-none absolute -top-4 right-8 lg:top-4 lg:right-28 hidden md:block text-[#050B09]/85 rotate-[12deg]">
              <LoopArrowTop className="w-20 h-24 lg:w-28 lg:h-32" />
            </div>

            <h1 className="reveal-lines font-head text-[clamp(3.5rem,10vw,11rem)] leading-[1.02] font-extrabold tracking-[-0.055em]">
              <span className="brk">Systems</span>
              <br />
              <span className="brk">shipped</span>
            </h1>

            <div className="mt-8 sm:mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="reveal reveal--up delay-1 font-head max-w-[28ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.15] font-medium tracking-[-0.02em]">
                30+ production systems built, verified, and operated under real enterprise SLAs
              </p>
              <div className="reveal reveal--up delay-2 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="btn-interactive inline-flex h-14 items-center gap-2.5 rounded-full bg-[#050B09] px-8 text-[17px] font-medium text-[#FDFDF8] transition-opacity duration-200 hover:opacity-90"
                >
                  Scope your build
                  <Arrow size={18} />
                </Link>
                <a
                  href="#built-with"
                  className="btn-interactive inline-flex h-14 items-center rounded-full border border-[#050B09] px-8 text-[17px] font-medium transition-colors duration-200 hover:bg-[#050B09] hover:text-[#FDFDF8]"
                >
                  Explore tech stack
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Ticker Bar */}
          <div className="reveal reveal--up delay-3 relative mt-8 sm:mt-10 lg:mt-12 border-t border-[#050B09]/25 pb-10 sm:pb-12 lg:pb-14">
            <dl className="mx-auto grid max-w-[1440px] grid-cols-3 px-6 lg:px-10">
              {[
                ["30+", "systems live"],
                ["99.97%", "uptime SLA"],
                ["<200ms", "tool call latency"],
              ].map(([v, l], i) => (
                <div key={l} className={`py-4 sm:py-5 ${i > 0 ? "border-l border-[#050B09]/25 pl-5 sm:pl-8" : ""}`}>
                  <dd className="font-head text-[clamp(1.5rem,4vw,3.5rem)] leading-none font-semibold tracking-[-0.03em] tabular-nums">
                    {v}
                  </dd>
                  <dt className="mt-1.5 text-[14px] font-medium text-[#050B09]/80">{l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* BUILT WITH SECTION: Architectural dark section */}
        <div id="built-with" className="bg-[#050B09]">
          <BuiltWithSection />
        </div>

        {/* Selected Work Production Deployments */}
        <section id="case-studies" className="relative border-t border-[rgba(253,253,248,0.12)] bg-[#050B09] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="reveal reveal--up flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 border-b border-[rgba(253,253,248,0.12)]">
              <div>
                <span className="font-mono-x text-[13px] text-[#94A39C]">
                  Case studies in production
                </span>
                <h2 className="font-head mt-2 text-[clamp(2rem,4vw,3.5rem)] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                  Verified production deployments
                </h2>
              </div>
              <p className="max-w-[42ch] text-[14px] text-[#94A39C]">
                All systems operated under mutual NDA. Real uptime, measured latency, and code owned 100% by the client
              </p>
            </div>

            <div className="mt-12 space-y-6">
              {CASE_STUDIES.map((item, idx) => (
                <article
                  key={item.num}
                  className={`reveal reveal--up delay-${(idx % 3) + 1} rounded-3xl border border-[rgba(253,253,248,0.12)] bg-[#0B1F19] p-6 sm:p-8 lg:p-10 transition-colors duration-200 hover:bg-[#0D2820]`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Number, Domain & Status */}
                    <div className="lg:col-span-3 flex flex-row lg:flex-col justify-between items-start gap-4 lg:pr-6 lg:border-r lg:border-[rgba(253,253,248,0.12)]">
                      <div>
                        <span className="block font-head text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-semibold tracking-[-0.03em] text-[#FDFDF8] tabular-nums">
                          {item.num}
                        </span>
                        <div className="mt-3 font-head text-[18px] sm:text-[20px] font-medium text-[#FDFDF8]">
                          {item.domain}
                        </div>
                      </div>
                      <div className="mt-0 lg:mt-4 inline-flex items-center rounded-full border border-[rgba(253,253,248,0.12)] bg-[#050B09] px-3.5 py-1.5 font-mono-x text-[13px] font-medium text-[#94A39C]">
                        {item.status}
                      </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-6">
                      <h3 className="font-head text-[clamp(1.5rem,2.5vw,2.25rem)] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#94A39C]">
                        {item.description}
                      </p>

                      {/* Highlights */}
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {item.highlights.map((h) => (
                          <li
                            key={h}
                            className="rounded-full border border-[rgba(253,253,248,0.12)] bg-[#050B09] px-3.5 py-1.5 text-[13px] font-medium text-[#94A39C]"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>

                      {/* Stack */}
                      <div className="mt-5 font-mono-x text-[13px] text-[#6B857B] border-t border-[rgba(253,253,248,0.12)] pt-3">
                        Stack: {item.stack}
                      </div>
                    </div>

                    {/* Metric Column */}
                    <div className="lg:col-span-3 lg:text-right border-t lg:border-t-0 border-[rgba(253,253,248,0.12)] pt-4 lg:pt-0">
                      <div className="font-head text-[clamp(2.5rem,4.5vw,3.75rem)] font-semibold tracking-[-0.03em] text-[var(--accent-loud)] leading-none tabular-nums">
                        {item.metric}
                      </div>
                      <div className="mt-2 text-[13px] font-medium text-[#94A39C] font-mono-x">
                        {item.label}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Bar */}
        <section className="border-t border-[rgba(253,253,248,0.12)] bg-[#0B1F19] py-16 sm:py-20 lg:py-24 text-center">
          <div className="reveal reveal--up mx-auto max-w-[800px] px-6">
            <h2 className="font-head text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
              Ready to ship a production system?
            </h2>
            <p className="mt-4 text-[16px] text-[#94A39C]">
              A 45 minute discovery call. You leave with a one page scope, a fixed quote, and a delivery date
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="/contact"
                className="btn-interactive inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--accent-loud)] px-8 text-[16px] font-medium text-[#050B09] transition-opacity duration-200 hover:opacity-90"
              >
                Book a discovery call
                <Arrow size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
