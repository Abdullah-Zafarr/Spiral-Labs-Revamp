"use client";

import React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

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

const PRINCIPLES = [
  {
    num: "01",
    title: "Ship, don't demo",
    body: "A prototype that never reaches users is a cost, not a deliverable. We optimize for what survives production load, API drift, and dirty data.",
  },
  {
    num: "02",
    title: "Rigor over hype",
    body: "Every claim is backed by an eval. Every system has telemetry. We bring statistical conviction and verifiable benchmarks, not a slide deck.",
  },
  {
    num: "03",
    title: "Transparent always",
    body: "Fixed scope, fixed timeline, fixed price, and weekly demos. No hourly games, no padded invoices, and zero silent budget overruns.",
  },
  {
    num: "04",
    title: "Senior, end to end",
    body: "No subcontracting, no offshore handoffs to juniors. The senior engineers on your discovery call are the exact engineers on the keyboard.",
  },
  {
    num: "05",
    title: "Yours to own",
    body: "Code, weights, prompts, and runbook artifacts are work for hire. SOC 2 and ISO 42001 aligned. You own 100% of everything we build.",
  },
  {
    num: "06",
    title: "We stay if you want",
    body: "30 day production support is included with every delivery. Retained pods are available for teams that want continuous evaluation and upgrades.",
  },
];

const TIMELINE = [
  {
    stage: "01",
    title: "The studio begins",
    detail: "Founded by senior systems engineers frustrated with brittle demos and prototype consultancy mills.",
  },
  {
    stage: "02",
    title: "Agents and evals as default",
    detail: "Standardized automated regression suites and synthetic drift monitoring across all LLM pipelines.",
  },
  {
    stage: "03",
    title: "Across three regions",
    detail: "Expanded production systems across EU, US, and MENA enterprises, adhering to strict data residency and compliance.",
  },
  {
    stage: "04",
    title: "30+ systems, one bar",
    detail: "Over thirty mission-critical systems deployed in healthcare, finance, logistics, and legal.",
  },
];

export default function AboutPage() {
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

            <h1 className="reveal-lines font-head text-[clamp(3.5rem,10vw,11rem)] leading-[0.92] font-semibold tracking-[-0.03em]">
              <span className="brk">The studio</span>
              <br />
              <span className="brk">behind it</span>
            </h1>

            <div className="mt-8 sm:mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="reveal reveal--up delay-1 font-head max-w-[28ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.15] font-medium tracking-[-0.02em]">
                We build the AI that actually ships. No offshore handoffs, no junior tiers
              </p>
              <div className="reveal reveal--up delay-2 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="btn-interactive inline-flex h-14 items-center gap-2.5 rounded-full bg-[#050B09] px-8 text-[17px] font-medium text-[#FDFDF8] transition-opacity duration-200 hover:opacity-90"
                >
                  Start a project
                  <Arrow size={18} />
                </Link>
                <Link
                  href="/services"
                  className="btn-interactive inline-flex h-14 items-center rounded-full border border-[#050B09] px-8 text-[17px] font-medium transition-colors duration-200 hover:bg-[#050B09] hover:text-[#FDFDF8]"
                >
                  See capabilities
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Ticker Bar */}
          <div className="reveal reveal--up delay-3 relative mt-8 sm:mt-10 lg:mt-12 border-t border-[#050B09]/25 pb-10 sm:pb-12 lg:pb-14">
            <dl className="mx-auto grid max-w-[1440px] grid-cols-3 px-6 lg:px-10">
              {[
                ["30+", "production systems"],
                ["6", "industries shipped"],
                ["100%", "work for hire IP"],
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

        {/* The Bar We Hold - Stat Block */}
        <section className="border-b border-[rgba(253,253,248,0.12)] bg-[#0B1F19] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="reveal reveal--up lg:col-span-7">
                <span className="font-mono-x text-[13px] text-[#94A39C]">
                  How we operate
                </span>
                <h2 className="font-head mt-3 max-w-[20ch] text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                  We measure everything we ship and hand you the numbers
                </h2>
                <p className="mt-6 text-[16px] leading-[1.65] text-[#94A39C]">
                  Every model is benchmarked against held-out distributions, regression-tested in CI, and continuously monitored in production. Drift, latency, and quality metrics surface inside the dashboard your team already uses before they reach your users.
                </p>
                <p className="mt-4 text-[16px] leading-[1.65] text-[#94A39C]">
                  We document so your team doesn&apos;t repeat the work. Architecture diagrams, runbooks, and incident playbooks land on week one, not week ten. When we leave, nothing breaks.
                </p>
              </div>

              <div className="reveal reveal--up delay-2 rounded-3xl border border-[rgba(253,253,248,0.12)] bg-[#050B09] p-8 sm:p-10 lg:col-span-5">
                <div
                  className="font-head text-[clamp(3.5rem,7vw,5.5rem)] leading-none font-semibold tracking-[-0.03em] tabular-nums"
                  style={{ color: "var(--accent-loud)" }}
                >
                  100%
                </div>
                <div className="mt-3 text-[15px] font-medium text-[#FDFDF8]">
                  Production ownership
                </div>
                <p className="mt-2 text-[14px] leading-[1.5] text-[#94A39C]">
                  Every system ships with automated evals, runbooks, and telemetry dashboards, owned by your internal engineering team on day two.
                </p>

                <div className="mt-8 border-t border-[rgba(253,253,248,0.12)] pt-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="font-head text-[24px] font-semibold tabular-nums text-[#FDFDF8]">30+</div>
                      <div className="text-[12px] text-[#94A39C]">Live production systems</div>
                    </div>
                    <div>
                      <div className="font-head text-[24px] font-semibold tabular-nums text-[#FDFDF8]">6</div>
                      <div className="text-[12px] text-[#94A39C]">Industries covered</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Six Principles */}
        <section className="border-b border-[rgba(253,253,248,0.12)] bg-[#050B09] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="reveal reveal--up grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <span className="font-mono-x text-[13px] text-[var(--accent-loud)]">
                  What we stand for
                </span>
                <h2 className="font-head mt-3 max-w-[18ch] text-[clamp(2.25rem,4.5vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                  Six principles, held without exception
                </h2>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-t border-[rgba(253,253,248,0.12)] pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                <p className="text-[15px] leading-[1.6] text-[#94A39C]">
                  Every engagement is governed by the same operating terms. We write them into the statement of work so incentives stay aligned from day one to handover.
                </p>
                <dl className="grid grid-cols-3 gap-4 border-t border-[rgba(253,253,248,0.12)] pt-4">
                  <div>
                    <dd className="font-head text-[20px] font-semibold tracking-[-0.02em] text-[#FDFDF8] tabular-nums">Fixed</dd>
                    <dt className="mt-0.5 font-mono-x text-[12px] text-[#6B857B]">scope & price</dt>
                  </div>
                  <div>
                    <dd className="font-head text-[20px] font-semibold tracking-[-0.02em] text-[#FDFDF8] tabular-nums">Senior</dd>
                    <dt className="mt-0.5 font-mono-x text-[12px] text-[#6B857B]">engineers only</dt>
                  </div>
                  <div>
                    <dd className="font-head text-[20px] font-semibold tracking-[-0.02em] text-[#FDFDF8] tabular-nums">30 days</dd>
                    <dt className="mt-0.5 font-mono-x text-[12px] text-[#6B857B]">live warranty</dt>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 border-t border-l border-[rgba(253,253,248,0.12)] md:grid-cols-2 lg:grid-cols-3">
              {PRINCIPLES.map((p, idx) => (
                <div
                  key={p.num}
                  className={`reveal reveal--up delay-${(idx % 3) + 1} fill-hover flex flex-col justify-between gap-8 border-r border-b border-[rgba(253,253,248,0.12)] bg-[#0B1F19]/40 p-7 sm:p-8`}
                >
                  <span className="font-head text-[clamp(2rem,3vw,2.5rem)] leading-none font-semibold tracking-[-0.03em] text-[#FDFDF8] tabular-nums">
                    {p.num}
                  </span>
                  <div>
                    <h3 className="font-head text-[1.5rem] sm:text-[1.65rem] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                      {p.title}
                    </h3>
                    <p className="muted mt-3 text-[15px] leading-[1.6] text-[#94A39C]">
                      {p.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline / Evolution */}
        <section className="bg-[#050B09] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="reveal reveal--up flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-mono-x text-[13px] text-[var(--accent-loud)]">
                  Our track record
                </span>
                <h2 className="font-head mt-3 max-w-[18ch] text-[clamp(2.25rem,4.5vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                  From first build to studio
                </h2>
              </div>
              <p className="max-w-[40ch] text-[15px] leading-[1.6] text-[#94A39C]">
                Four stages of compounding engineering standards across thirty-plus production deployments.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TIMELINE.map((item, idx) => (
                <div
                  key={item.stage}
                  className={`reveal reveal--up delay-${idx + 1} flex flex-col justify-between rounded-2xl border border-[rgba(253,253,248,0.12)] bg-[#0B1F19] p-7 transition-colors duration-200 hover:bg-[#0D2820]`}
                >
                  <div>
                    <div className="font-head text-[2rem] leading-none font-semibold tracking-[-0.03em] tabular-nums text-[#FDFDF8]">
                      {item.stage}
                    </div>
                    <h3 className="font-head mt-5 text-[1.35rem] font-semibold tracking-[-0.02em] text-[#FDFDF8]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.6] text-[#94A39C]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
