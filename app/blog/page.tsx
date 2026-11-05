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

interface Post {
  title: string;
  category: "Deep Dive" | "Case Study" | "Architecture";
  readTime: string;
  summary: string;
  tag: string;
}

const POSTS: Post[] = [
  {
    category: "Architecture",
    title: "Why your RAG pipeline needs evals before it needs scale",
    readTime: "5 min read",
    summary:
      "How premature vector database scaling hides recall regressions, and why continuous synthetic evaluation harnesses are the only defense against silent retrieval degradation.",
    tag: "RAG & Knowledge",
  },
  {
    category: "Deep Dive",
    title: "How conversational AI is transforming customer support",
    readTime: "4 min read",
    summary:
      "Replacing brittle decision trees with grounded multi-turn assistants trained on private company knowledge and strictly bounded by hallucination monitors.",
    tag: "Conversational AI",
  },
  {
    category: "Deep Dive",
    title: "Trends in mobile-first AI design for 2026",
    readTime: "3 min read",
    summary:
      "Balancing on-device 4-bit quantization, low-latency streaming tokens over HTTP/2, and minimal battery drain for edge intelligence.",
    tag: "Edge & Vision",
  },
  {
    category: "Case Study",
    title: "US fintech secures $12M in funding with an AI marketing engine",
    readTime: "Case Study",
    summary:
      "Architected an automated multi-channel prediction and campaign generation system adhering to strict banking compliance standards.",
    tag: "FinTech, $12M raised",
  },
  {
    category: "Case Study",
    title: "Autonomous agents scale a retail platform to 100K monthly transactions",
    readTime: "Case Study",
    summary:
      "Multi-step tool calling, dynamic inventory graph reasoning, and sub-200ms dispatch across legacy ERP databases.",
    tag: "Agents, 100K volume",
  },
  {
    category: "Case Study",
    title: "Hospitality platform cuts inference cost 53% with model migration",
    readTime: "Case Study",
    summary:
      "Migrating from proprietary SaaS endpoints to self-hosted vLLM clusters with continuous regression testing.",
    tag: "Infra, 53% lower cost",
  },
];

const FILTERS = ["All", "Architecture", "Deep Dive", "Case Study"] as const;

export default function BlogPage() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filteredPosts =
    activeFilter === "All"
      ? POSTS
      : POSTS.filter((p) => p.category === activeFilter);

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
              <span className="brk">Insights &amp;</span>
              <br />
              <span className="brk">notes</span>
            </h1>

            <div className="mt-8 sm:mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="reveal reveal--blur delay-1 font-head max-w-[28ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.15] font-medium tracking-[-0.02em]">
                Deep dives, field notes, and real lessons from operating AI systems in production
              </p>
              <div className="reveal reveal--blur delay-2 flex flex-wrap gap-3">
                <a
                  href="#notes"
                  className="btn-interactive inline-flex h-14 items-center gap-2.5 rounded-full bg-[#050B09] px-8 text-[17px] font-medium text-[#FDFDF8] hover:opacity-90"
                >
                  Explore notes
                  <Arrow size={18} />
                </a>
                <Link
                  href="/contact"
                  className="btn-interactive inline-flex h-14 items-center rounded-full border border-[#050B09] px-8 text-[17px] font-medium hover:bg-[#050B09] hover:text-[#FDFDF8]"
                >
                  Discuss architecture
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Ticker Bar */}
          <div className="reveal reveal--up delay-3 relative mt-8 sm:mt-10 lg:mt-12 border-t border-[#050B09]/25 pb-10 sm:pb-12 lg:pb-14">
            <dl className="mx-auto grid max-w-[1440px] grid-cols-3 px-6 lg:px-10">
              {[
                ["6", "production notes"],
                ["0%", "sponsored fluff"],
                ["100%", "tested in prod"],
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

        {/* POSTS SECTION: Architectural dark section */}
        <section id="notes" className="bg-[#050B09] py-20 sm:py-24 lg:py-32">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            {/* Filter buttons */}
            <div className="reveal reveal--up flex flex-wrap gap-2 pb-12 border-b border-[rgba(253,253,248,0.12)]">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActiveFilter(f)}
                  className={`rounded-full px-5 py-2 text-[14px] font-medium transition-all duration-200 cursor-pointer ${
                    activeFilter === f
                      ? "bg-[var(--accent-loud)] text-[#050B09] scale-[1.02]"
                      : "border border-[rgba(253,253,248,0.14)] bg-[#091612] text-[#A9B8B1] hover:text-[#FDFDF8]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Posts Grid */}
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post, idx) => (
                <article
                  key={post.title}
                  className={`reveal reveal--up scan delay-${(idx % 3) + 1} fill-hover group flex min-h-[340px] flex-col justify-between rounded-3xl border border-[rgba(253,253,248,0.14)] p-8 hover:-translate-y-1`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono-x text-[12px]">
                      <span className="pop font-semibold">{post.category}</span>
                      <span className="muted text-[#94A39C]">{post.readTime}</span>
                    </div>

                    <h2 className="font-head mt-5 text-[1.65rem] leading-[1.1] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                      {post.title}
                    </h2>

                    <p className="muted mt-4 text-[15px] leading-[1.6] text-[#94A39C]">
                      {post.summary}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-current/20 pt-4 font-mono-x text-[12px]">
                    <span className="muted text-[#94A39C]">{post.tag}</span>
                    <span className="pop inline-flex items-center gap-1.5 font-semibold transition-transform duration-200 group-hover:translate-x-1">
                      Read note <Arrow size={14} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Bar */}
        <section className="border-t border-[rgba(253,253,248,0.12)] bg-[#07130F] py-20 lg:py-28 text-center">
          <div className="reveal reveal--rise mx-auto max-w-[800px] px-6">
            <h2 className="font-head text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-[-0.04em] text-[#FDFDF8]">
              Have an architecture to discuss?
            </h2>
            <p className="mt-4 text-[16px] text-[#A9B8B1]">
              Talk directly with the senior engineers who build and maintain production AI systems
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="/contact"
                className="btn-interactive inline-flex h-13 items-center gap-2.5 rounded-full bg-[var(--accent-loud)] px-8 text-[16px] font-medium text-[#050B09] hover:opacity-90"
              >
                Start a conversation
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
