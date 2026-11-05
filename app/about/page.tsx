"use client";

import React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PrincipleDiagram, CARD_STYLES } from "@/components/CapabilityDiagram";

function Arrow({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const PRINCIPLES = [
  {
    num: "01",
    title: "Ship, don't demo",
    tag: "Production first",
    stat: "99.97% SLA",
    body: "A prototype that never reaches users is a cost, not a deliverable. We optimize for what survives production load, API drift, and dirty data.",
  },
  {
    num: "02",
    title: "Rigor over hype",
    tag: "Measured",
    stat: "100% gated",
    body: "Every claim is backed by an eval. Every system has telemetry. We bring statistical conviction and verifiable benchmarks, not a slide deck.",
  },
  {
    num: "03",
    title: "Transparent always",
    tag: "Commercials",
    stat: "Weekly demos",
    body: "Fixed scope, fixed timeline, fixed price, and weekly demos. No hourly games, no padded invoices, and zero silent budget overruns.",
  },
  {
    num: "04",
    title: "Senior, end to end",
    tag: "Team",
    stat: "Zero juniors",
    body: "No subcontracting, no offshore handoffs to juniors. The senior engineers on your discovery call are the exact engineers on the keyboard.",
  },
  {
    num: "05",
    title: "Yours to own",
    tag: "IP & security",
    stat: "100% your IP",
    body: "Code, weights, prompts, and runbook artifacts are work for hire. SOC 2 and ISO 42001 aligned. You own 100% of everything we build.",
  },
  {
    num: "06",
    title: "We stay if you want",
    tag: "Handover",
    stat: "30d warranty",
    body: "30 day production support is included with every delivery. Retained pods are available for teams that want continuous evaluation and upgrades.",
  },
];

const TIMELINE = [
  {
    stage: "01",
    metric: "Day 1",
    title: "The studio begins",
    detail: "Founded by senior systems engineers frustrated with brittle demos and prototype consultancy mills.",
  },
  {
    stage: "02",
    metric: "100% CI",
    title: "Agents and evals as default",
    detail: "Standardized automated regression suites and synthetic drift monitoring across all LLM pipelines.",
  },
  {
    stage: "03",
    metric: "EU · US · MENA",
    title: "Across three regions",
    detail: "Expanded production systems across enterprise jurisdictions, adhering to strict data residency and compliance.",
  },
  {
    stage: "04",
    metric: "30+ live",
    title: "30+ systems, one bar",
    detail: "Over thirty mission-critical systems deployed in healthcare, finance, govtech, logistics, and education.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />

      <main id="top">
        {/* HERO: full-bleed loud banner */}
        <section className="on-loud relative flex flex-col justify-between overflow-hidden bg-[var(--accent-loud)] pt-[140px] sm:pt-[152px] lg:pt-[164px] text-[#050B09] transition-colors duration-300">
          <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-10">
            {/* Staggered 6-principle plate index */}
            <nav aria-label="Jump to a principle" className="absolute top-[-8px] right-10 hidden w-[clamp(440px,32vw,580px)] grid-cols-3 gap-3 lg:grid">
              {PRINCIPLES.map((p, n) => {
                const st = n === 0 ? { bg: "#050B09", ink: "#FDFDF8", hairline: false } : CARD_STYLES[n];
                return (
                  <a
                    key={p.num}
                    href={`#principle-${p.num}`}
                    aria-label={p.title}
                    title={p.title}
                    style={{ backgroundColor: st.bg, color: st.ink, ["--card-bg" as string]: st.bg }}
                    className={`cap-card is-visible group relative flex h-[112px] w-full items-center justify-center rounded-[16px] ${n % 2 === 1 ? "mt-4" : ""} ${
                      st.hairline ? "border border-[rgba(253,253,248,0.14)]" : ""
                    }`}
                  >
                    <span className="font-mono-x absolute top-2.5 left-3 text-[11px] opacity-60 tabular-nums">{p.num}</span>
                    <PrincipleDiagram index={n} height={60} center />
                  </a>
                );
              })}
            </nav>

            <h1 className="reveal-lines font-head text-[clamp(3.25rem,8.5vw,9rem)] leading-[1] font-semibold tracking-[-0.03em]">
              <span className="brk">The studio</span>
              <br />
              <span className="brk">behind it</span>
            </h1>

            <div className="mt-10 sm:mt-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="reveal reveal--up delay-1 font-head max-w-[34ch] text-[clamp(1.15rem,1.6vw,1.35rem)] leading-[1.4] font-medium text-[#050B09]/90">
                We build the AI that actually ships. No offshore handoffs, no junior tiers
              </p>
              <div className="reveal reveal--up delay-2 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="btn-interactive inline-flex h-12 items-center gap-2.5 rounded-full bg-[#050B09] px-6 text-[15px] font-medium text-[#FDFDF8] hover:opacity-90"
                >
                  Start a project
                  <Arrow size={16} />
                </Link>
                <a
                  href="#principles"
                  className="btn-interactive inline-flex h-12 items-center rounded-full border border-[#050B09] px-6 text-[15px] font-medium hover:bg-[#050B09] hover:text-[#FDFDF8]"
                >
                  Our principles
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Stats Bar */}
          <div className="reveal reveal--up delay-3 relative mt-10 sm:mt-12 border-t border-[#050B09]/20 pb-8 sm:pb-10">
            <dl className="mx-auto grid max-w-[1440px] grid-cols-3 px-6 lg:px-10">
              {[
                ["30+", "production systems"],
                ["6", "industries shipped"],
                ["100%", "work for hire IP"],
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

        {/* SIX PRINCIPLES: Staggered flat colored cards with animated diagrams */}
        <section id="principles" className="bg-[#050B09] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-mono-x text-[12px] text-[#94A39C]">What we stand for</p>
                <h2 className="font-head mt-1.5 text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                  Six principles, held without exception
                </h2>
              </div>
              <p className="max-w-[42ch] text-[14px] leading-[1.5] text-[#94A39C]">
                Written directly into every statement of work so incentives stay aligned from day one to handover
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PRINCIPLES.map((p, idx) => {
                const st = CARD_STYLES[idx];
                return (
                  <article
                    key={p.num}
                    id={`principle-${p.num}`}
                    style={{ backgroundColor: st.bg, color: st.ink, ["--card-bg" as string]: st.bg, scrollMarginTop: 112 }}
                    className={`cap-card is-visible flex min-h-[328px] flex-col rounded-[20px] p-6 ${
                      st.hairline ? "border border-[rgba(253,253,248,0.14)]" : ""
                    } ${idx % 3 === 1 ? "lg:mt-8" : ""}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-x text-[12px] opacity-60 tabular-nums">{p.num}</span>
                      <span className="font-mono-x text-[11px] opacity-65">{p.tag}</span>
                    </div>
                    <div className="my-4 flex h-[100px] items-center justify-start">
                      <PrincipleDiagram index={idx} height={96} />
                    </div>
                    <div className="mt-auto">
                      <h3 className="font-head text-[1.5rem] leading-[1.1] font-semibold tracking-[-0.03em]">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.5] opacity-75">{p.body}</p>
                      <div className="mt-4 flex items-baseline justify-between border-t border-current/15 pt-3">
                        <span className="font-head text-[1.15rem] leading-none font-semibold tracking-[-0.02em] tabular-nums">
                          {p.stat}
                        </span>
                        <span className="font-mono-x text-[11px] opacity-60">In every SOW</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW WE OPERATE: Paper editorial split for visual rhythm */}
        <section className="on-paper bg-[#FDFDF8] py-16 sm:py-20 lg:py-24 text-[#050B09]">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono-x text-[12px] text-[#050B09]/60">How we operate</p>
                <h2 className="font-head mt-2 max-w-[18ch] text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.03em]">
                  We measure everything we ship and hand you the numbers
                </h2>
                <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.65] text-[#050B09]/75">
                  Every model is benchmarked against held-out distributions, regression-tested in CI, and continuously monitored in production. Drift, latency, and quality metrics surface inside the dashboard your team already uses before they reach your users.
                </p>
                <p className="mt-3.5 max-w-[56ch] text-[16px] leading-[1.65] text-[#050B09]/75">
                  Architecture diagrams, runbooks, and incident playbooks land on week one, not week ten. When we leave, nothing breaks.
                </p>
              </div>

              <div className="rounded-[24px] bg-[#0D3B2E] p-8 sm:p-10 text-[#FDFDF8] lg:col-span-5">
                <div
                  className="font-head text-[clamp(3.25rem,6vw,5rem)] leading-none font-semibold tracking-[-0.03em] tabular-nums"
                  style={{ color: "var(--accent-loud)" }}
                >
                  100%
                </div>
                <div className="mt-3 text-[16px] font-medium">Production ownership</div>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#B7C7C0]">
                  Every system ships with automated evals, runbooks, and telemetry dashboards owned by your internal engineering team.
                </p>

                <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[rgba(253,253,248,0.2)] pt-6">
                  <div>
                    <dd className="font-head text-[1.5rem] leading-none font-semibold tabular-nums">30+</dd>
                    <dt className="mt-1.5 text-[12px] text-[#B7C7C0]">Systems live</dt>
                  </div>
                  <div>
                    <dd className="font-head text-[1.5rem] leading-none font-semibold tabular-nums">Week 1</dd>
                    <dt className="mt-1.5 text-[12px] text-[#B7C7C0]">Runbooks live</dt>
                  </div>
                  <div>
                    <dd className="font-head text-[1.5rem] leading-none font-semibold tabular-nums">24h</dd>
                    <dt className="mt-1.5 text-[12px] text-[#B7C7C0]">NDA & MSA</dt>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* TIMELINE: Exposed hairline ledger */}
        <section className="bg-[#050B09] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono-x text-[12px] text-[#94A39C]">Our track record</p>
                <h2 className="font-head mt-1.5 text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                  From first build to studio
                </h2>
              </div>
              <p className="max-w-[40ch] text-[14px] leading-[1.5] text-[#94A39C]">
                Four stages of compounding engineering standards across thirty-plus production deployments
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 border-t border-l border-[rgba(253,253,248,0.12)] sm:grid-cols-2 lg:grid-cols-4">
              {TIMELINE.map((item) => (
                <article
                  key={item.stage}
                  className="fill-hover flex min-h-[250px] flex-col justify-between border-r border-b border-[rgba(253,253,248,0.12)] p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-x muted text-[12px] text-[#94A39C] tabular-nums">{item.stage}</span>
                    <span className="pop font-mono-x text-[12px] text-[var(--accent-loud)] tabular-nums">{item.metric}</span>
                  </div>
                  <div className="mt-8">
                    <h3 className="font-head text-[1.4rem] leading-[1.15] font-semibold tracking-[-0.025em] text-[#FDFDF8]">
                      {item.title}
                    </h3>
                    <p className="muted mt-2.5 text-[14px] leading-[1.55] text-[#94A39C]">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Bar */}
        <section className="border-t border-[rgba(253,253,248,0.12)] bg-[#050B09] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-head text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                Want the team on the call on the keyboard?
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
