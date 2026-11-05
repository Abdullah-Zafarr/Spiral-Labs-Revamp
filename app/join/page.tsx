"use client";

import React, { useState } from "react";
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

const DISCIPLINES = [
  {
    role: "AI and ML Engineers",
    focus: "Models from prototype to production",
    desc: "Fine-tuning, quantization, and deployment of open weights models (Llama, Mistral, Qwen) and frontier LLM orchestration on high-throughput infra.",
    skills: "PyTorch, vLLM, TensorRT-LLM, Hugging Face",
  },
  {
    role: "Agent Engineers",
    focus: "Multi-step reasoning and tool use",
    desc: "Architecting autonomous systems that decompose goals, call internal APIs, handle schema errors, and verify results before answering.",
    skills: "Claude, LangGraph, Temporal, Python",
  },
  {
    role: "Full-Stack Engineers",
    focus: "Ship the product around the model",
    desc: "High-performance React and Next.js interfaces, streaming websockets, auth guardrails, and real-time observability telemetry.",
    skills: "TypeScript, Next.js, Node.js, Tailwind",
  },
  {
    role: "MLOps and Infra",
    focus: "Deploy, scale, observe",
    desc: "Automated model deployments, GPU cluster management, Ray clusters, Terraform IaC, and continuous drift monitoring.",
    skills: "Kubernetes, AWS, GCP, Terraform, Datadog",
  },
  {
    role: "Applied Research",
    focus: "Evals, fine-tunes, frontier work",
    desc: "Designing held-out benchmark datasets, synthetic evaluation harnesses, and domain-specific reinforcement learning.",
    skills: "Evals, Synthetic Data, RAG Triad, Statistical QA",
  },
  {
    role: "Design and Product",
    focus: "Interfaces for intelligent systems",
    desc: "Crafting quiet, high-craft software tools and dashboards that turn complex machine learning telemetry into clear operator controls.",
    skills: "Systems Design, Figma, Interaction Design, Craft",
  },
];

const TYPES = ["All types", "Remote", "Hybrid", "Onsite"] as const;
const TEAMS = ["All teams", "Engineering", "Research", "Design", "Product"] as const;

export default function JoinPage() {
  const [selectedType, setSelectedType] = useState<string>("All types");
  const [selectedTeam, setSelectedTeam] = useState<string>("All teams");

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
              <span className="brk">Build with</span>
              <br />
              <span className="brk">Spiral Lab</span>
            </h1>

            <div className="mt-8 sm:mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="reveal reveal--blur delay-1 font-head max-w-[28ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.15] font-medium tracking-[-0.02em]">
                We&apos;re a small, senior team shipping production AI on schedule
              </p>
              <div className="reveal reveal--blur delay-2 flex flex-wrap gap-3">
                <a
                  href="#offer"
                  className="btn-interactive inline-flex h-14 items-center gap-2.5 rounded-full bg-[#050B09] px-8 text-[17px] font-medium text-[#FDFDF8] hover:opacity-90"
                >
                  Explore disciplines
                  <Arrow size={18} />
                </a>
                <a
                  href="mailto:work.jawwadhussain@gmail.com?subject=Engineering%20Application%20for%20Spiral%20Lab"
                  className="btn-interactive inline-flex h-14 items-center rounded-full border border-[#050B09] px-8 text-[17px] font-medium hover:bg-[#050B09] hover:text-[#FDFDF8]"
                >
                  Send resume
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Ticker Bar */}
          <div className="reveal reveal--up delay-3 relative mt-8 sm:mt-10 lg:mt-12 border-t border-[#050B09]/25 pb-10 sm:pb-12 lg:pb-14">
            <dl className="mx-auto grid max-w-[1440px] grid-cols-3 px-6 lg:px-10">
              {[
                ["Senior", "density team"],
                ["High", "autonomy and scope"],
                ["Global", "EU, US, MENA"],
              ].map(([v, l], i) => (
                <div key={l} className={`py-4 sm:py-5 ${i > 0 ? "border-l border-[#050B09]/25 pl-5 sm:pl-8" : ""}`}>
                  <dd className="font-head text-[clamp(1.5rem,4vw,3.5rem)] leading-none font-bold tracking-[-0.04em] tabular-nums">
                    {v}
                  </dd>
                  <dt className="mt-1.5 text-[14px] font-medium text-[#050B09]/80">{l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Current Openings Section */}
        <section id="careers" className="border-b border-[rgba(253,253,248,0.12)] bg-[#050B09] py-20 lg:py-28">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="reveal reveal--up flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="font-mono-x text-[13px] text-[var(--accent-loud)]">
                  Open positions
                </span>
                <h2 className="font-head mt-2 text-[clamp(2rem,4vw,3.5rem)] font-bold tracking-[-0.03em] text-[#FDFDF8]">
                  Current openings
                </h2>
              </div>
              <div className="font-mono-x text-[14px] text-[#94A39C]">
                0 open roles currently
              </div>
            </div>

            {/* Filter buttons */}
            <div className="reveal reveal--up delay-1 mt-10 flex flex-wrap gap-2">
              {TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedType(t)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                    selectedType === t
                      ? "bg-[var(--accent-loud)] text-[#050B09] scale-[1.02]"
                      : "border border-[rgba(253,253,248,0.14)] bg-[#091612] text-[#A9B8B1] hover:text-[#FDFDF8]"
                  }`}
                >
                  {t}
                </button>
              ))}
              <div className="mx-2 hidden h-8 w-px bg-[rgba(253,253,248,0.14)] sm:block" />
              {TEAMS.map((tm) => (
                <button
                  key={tm}
                  type="button"
                  onClick={() => setSelectedTeam(tm)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                    selectedTeam === tm
                      ? "bg-[var(--accent-loud)] text-[#050B09] scale-[1.02]"
                      : "border border-[rgba(253,253,248,0.14)] bg-[#091612] text-[#A9B8B1] hover:text-[#FDFDF8]"
                  }`}
                >
                  {tm}
                </button>
              ))}
            </div>

            {/* Empty State Banner */}
            <div className="reveal reveal--scale delay-2 scan mt-8 rounded-3xl border border-[rgba(253,253,248,0.14)] bg-[#091612] p-12 text-center">
              <div
                className="font-mono-x mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[rgba(253,253,248,0.14)] bg-[#050B09] text-[20px]"
                style={{ color: "var(--accent-loud)" }}
              >
                00
              </div>
              <h3 className="font-head mt-6 text-[22px] font-bold text-[#FDFDF8]">
                No roles match your filters right now
              </h3>
              <p className="mx-auto mt-2 max-w-[44ch] text-[15px] text-[#94A39C]">
                We keep our engineering density high and only hire when we take on expanded retained capacity. Write directly to discuss your background.
              </p>
              <div className="mt-6 flex justify-center gap-4">
                <a
                  href="mailto:work.jawwadhussain@gmail.com?subject=General%20Application%20for%20Spiral%20Lab"
                  className="btn-interactive inline-flex h-11 items-center rounded-full bg-[var(--accent-loud)] px-6 text-[14px] font-medium text-[#050B09] hover:opacity-90"
                >
                  Send your portfolio
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* What We Offer / Disciplines */}
        <section id="offer" className="bg-[#050B09] py-24 lg:py-32">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="reveal reveal--rise max-w-[42ch]">
              <span className="font-mono-x text-[13px] text-[var(--accent-loud)]">
                What we offer
              </span>
              <h2 className="font-head mt-3 text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] font-bold tracking-[-0.04em] text-[#FDFDF8]">
                The work you&apos;d do here
              </h2>
              <p className="mt-4 text-[16px] text-[#94A39C]">
                Every discipline below is hands-on and ships to production, with no busywork and no junior tiers. This is where senior engineers spend their day at Spiral Lab.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 border-t border-l border-[rgba(253,253,248,0.14)] md:grid-cols-2 lg:grid-cols-3">
              {DISCIPLINES.map((d, i) => (
                <div
                  key={d.role}
                  className={`reveal reveal--up scan delay-${(i % 3) + 1} fill-hover flex min-h-[320px] flex-col justify-between border-r border-b border-[rgba(253,253,248,0.14)] p-8`}
                >
                  <div>
                    <span className="font-mono-x text-[12px] text-[#94A39C]">
                      0{i + 1}
                    </span>
                    <h3 className="font-head mt-4 text-[1.65rem] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                      {d.role}
                    </h3>
                    <div className="font-mono-x pop mt-1 text-[13px] text-[var(--accent-loud)]">
                      {d.focus}
                    </div>
                    <p className="muted mt-4 text-[15px] leading-[1.6] text-[#94A39C]">
                      {d.desc}
                    </p>
                  </div>

                  <div className="font-mono-x muted mt-6 border-t border-current/20 pt-4 text-[12px] text-[#94A39C]">
                    {d.skills}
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
