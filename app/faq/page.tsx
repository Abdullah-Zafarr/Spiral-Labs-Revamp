"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FaqDiagram, CARD_STYLES } from "@/components/CapabilityDiagram";

function Arrow({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type Topic = "Engagements" | "Technical" | "Commercial" | "Governance";

interface FAQItem {
  q: string;
  a: string;
  category: Topic;
  stat: string;
}

const TOPIC_META: { name: Topic; num: string; summary: string; metric: string; label: string; styleIdx: number }[] = [
  { name: "Engagements", num: "01", summary: "Kickoff, weekly demos, and 30-day handover", metric: "6–12 wk", label: "to production", styleIdx: 0 },
  { name: "Technical", num: "02", summary: "Models, stack integration, and CI evals", metric: "<1.2%", label: "hallucination", styleIdx: 1 },
  { name: "Commercial", num: "03", summary: "Fixed scope, weekly invoices, zero hourly billing", metric: "Fixed", label: "scope & quote", styleIdx: 2 },
  { name: "Governance", num: "04", summary: "SOC 2, ISO 42001, data residency, and 100% IP", metric: "100%", label: "client IP", styleIdx: 3 },
];

const FAQS: FAQItem[] = [
  {
    category: "Engagements",
    stat: "48h scope",
    q: "How do engagements typically start?",
    a: "A free 45 minute discovery call, followed within 48 hours by a one page scope, a fixed quote, a delivery date, and the names of the engineers assigned. Once approved, kickoff happens within two weeks and you see a working slice in week one.",
  },
  {
    category: "Engagements",
    stat: "6–12 weeks",
    q: "How long does it take to ship?",
    a: "Most production systems ship in 6 to 12 weeks depending on integration surface and data readiness. Two week discovery sprints are available if you want a working prototype before committing, which is useful for board approval or internal alignment.",
  },
  {
    category: "Technical",
    stat: "Model agnostic",
    q: "What models & providers do you work with?",
    a: "We are model agnostic. Default opinions: Anthropic Claude for reasoning and agents, OpenAI GPT-4 for general NLP, and open weights (Llama, Mistral, Qwen) for on-prem and air-gapped deployments. Embedding stacks: OpenAI, Voyage, Cohere, plus open weights alternatives.",
  },
  {
    category: "Technical",
    stat: "Your VPC",
    q: "Do you work on top of our existing stack?",
    a: "Yes. We integrate with your data warehouses (Snowflake, BigQuery, Redshift), vector stores (pgvector, Pinecone, Weaviate), identity providers (Okta, Auth0), and observability stacks (Datadog, Grafana, Honeycomb). We bring opinionated defaults but adapt to your environment.",
  },
  {
    category: "Commercial",
    stat: "Zero hourly",
    q: "How is pricing structured?",
    a: "Sprint-based fixed scope, or retained pods billed monthly. No hourly billing because we never want an incentive to drag things out. Quotes are provided up front after discovery, with weekly invoicing during active engagements.",
  },
  {
    category: "Governance",
    stat: "SOC 2 · ISO",
    q: "What about compliance, data residency, and IP?",
    a: "SOC 2 Type II controls in place and ISO 42001 aligned. Mutual NDA, MSA, and DPA are available on request and usually signed within 24 hours. Data residency covers EU, US, or your VPC. All code and model artifacts are work for hire, so you own everything we build.",
  },
  {
    category: "Engagements",
    stat: "30d support",
    q: "What happens after launch?",
    a: "Every engagement ships with handover documentation, runbooks, monitoring dashboards, and a 30 day production support window included at no extra cost. After that, retained pods (1 to 3 days per week of senior AI engineering) are available for ongoing evaluation, fine-tuning, and upgrades.",
  },
  {
    category: "Commercial",
    stat: "Weekly demos",
    q: "What if the project goes off the rails?",
    a: "Weekly demos catch drift early. If at any point we believe the original scope no longer makes sense, we surface it the same week with a written rescope and the cost implications. No silent overruns, ever.",
  },
  {
    category: "Governance",
    stat: "Senior only",
    q: "Who actually does the work?",
    a: "Senior engineers with prior production AI experience, with no offshore subcontracting and no junior team members billed at senior rates. The people on the discovery call are the people on the keyboard.",
  },
];

const CATEGORIES = ["All", "Engagements", "Technical", "Commercial", "Governance"] as const;

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1]);

  const toggleIndex = (i: number) => {
    setOpenIndices((prev) =>
      prev.includes(i) ? prev.filter((idx) => idx !== i) : [...prev, i]
    );
  };

  const filteredFaqs =
    activeCategory === "All"
      ? FAQS
      : FAQS.filter((f) => f.category === activeCategory);

  const activeTopic =
    TOPIC_META.find((t) => t.name === activeCategory) ?? TOPIC_META[0];
  const activeStyle = CARD_STYLES[activeTopic.styleIdx];

  return (
    <>
      <Header />

      <main id="top">
        {/* HERO: full-bleed loud banner */}
        <section className="on-loud relative flex flex-col justify-between overflow-hidden bg-[var(--accent-loud)] pt-[140px] sm:pt-[152px] lg:pt-[164px] text-[#050B09] transition-colors duration-300">
          <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-10">
            {/* Staggered 4-topic plate index */}
            <nav aria-label="Filter by topic" className="absolute top-[-4px] right-10 hidden w-[clamp(480px,34vw,640px)] grid-cols-4 gap-3 lg:grid xl:gap-4">
              {TOPIC_META.map((t, n) => {
                const st = n === 0 ? { bg: "#050B09", ink: "#FDFDF8", hairline: false } : CARD_STYLES[t.styleIdx];
                return (
                  <a
                    key={t.name}
                    href="#faqs"
                    aria-label={t.name}
                    title={t.name}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveCategory(t.name);
                      setOpenIndices([0, 1]);
                      requestAnimationFrame(() =>
                        document.getElementById("faqs")?.scrollIntoView({ behavior: "smooth", block: "start" })
                      );
                    }}
                    style={{ backgroundColor: st.bg, color: st.ink, ["--card-bg" as string]: st.bg }}
                    className={`cap-card is-visible group relative flex aspect-square w-full flex-col justify-between rounded-[16px] p-3.5 ${
                      n % 2 === 1 ? "mt-6" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-x text-[11px] opacity-60 tabular-nums">{t.num}</span>
                      <span className="font-mono-x text-[10px] opacity-70">{t.metric}</span>
                    </div>
                    <div className="my-auto flex items-center justify-center">
                      <FaqDiagram index={n} height={58} center />
                    </div>
                    <span className="font-head text-[13px] leading-none font-semibold tracking-[-0.02em]">{t.name}</span>
                  </a>
                );
              })}
            </nav>

            <h1 className="reveal-lines font-head text-[clamp(3.25rem,8.5vw,9rem)] leading-[1] font-semibold tracking-[-0.03em]">
              <span className="brk">Frequently</span>
              <br />
              <span className="brk">asked</span>
            </h1>

            <div className="mt-10 sm:mt-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="reveal reveal--up delay-1 font-head max-w-[34ch] text-[clamp(1.15rem,1.6vw,1.35rem)] leading-[1.4] font-medium text-[#050B09]/90">
                No sales fluff. Direct answers on how we scope, price, and ship production AI
              </p>
              <div className="reveal reveal--up delay-2 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="btn-interactive inline-flex h-12 items-center gap-2.5 rounded-full bg-[#050B09] px-6 text-[15px] font-medium text-[#FDFDF8] hover:opacity-90"
                >
                  Ask a question
                  <Arrow size={16} />
                </Link>
                <Link
                  href="/services"
                  className="btn-interactive inline-flex h-12 items-center rounded-full border border-[#050B09] px-6 text-[15px] font-medium hover:bg-[#050B09] hover:text-[#FDFDF8]"
                >
                  See capabilities
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Stats Bar */}
          <div className="reveal reveal--up delay-3 relative mt-10 sm:mt-12 border-t border-[#050B09]/20 pb-8 sm:pb-10">
            <dl className="mx-auto grid max-w-[1440px] grid-cols-3 px-6 lg:px-10">
              {[
                ["100%", "IP ownership"],
                ["<24h", "quote turnaround"],
                ["Fixed", "price and timeline"],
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

        {/* FULL-WIDTH 1440PX SPLIT LEDGER: Topic plates on the left, questions on the right */}
        <section id="faqs" style={{ scrollMarginTop: 96 }} className="bg-[#050B09] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-10">
              <h2 className="font-head text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                Nine questions, answered plainly
              </h2>

              {/* Quiet Filter Bar matching /services */}
              <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter questions by topic">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveCategory(cat);
                        setOpenIndices([0, 1]);
                      }}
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

            <div className="grid grid-cols-1 gap-8 border-t border-[rgba(253,253,248,0.12)] pt-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              {/* Left 4 cols: Interactive topic plates so the full 1440px width is used */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
                <div
                  style={{ backgroundColor: activeStyle.bg, color: activeStyle.ink, ["--card-bg" as string]: activeStyle.bg }}
                  className="cap-card is-visible rounded-[20px] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-x text-[12px] opacity-60 tabular-nums">{activeTopic.num}</span>
                    <span className="font-mono-x text-[11px] opacity-65">
                      {activeCategory === "All" ? `${FAQS.length} answers` : activeTopic.name}
                    </span>
                  </div>
                  <div className="my-5 flex h-[104px] items-center justify-center">
                    <FaqDiagram index={activeTopic.styleIdx} height={96} center />
                  </div>
                  <h3 className="font-head text-[1.5rem] leading-[1.1] font-semibold tracking-[-0.03em]">
                    {activeCategory === "All" ? "Every engagement, in writing" : activeTopic.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.5] opacity-75">{activeTopic.summary}</p>
                  <div className="mt-4 flex items-baseline gap-2 border-t border-current/15 pt-3">
                    <span className="font-head text-[1.5rem] leading-none font-semibold tracking-[-0.03em] tabular-nums">
                      {activeTopic.metric}
                    </span>
                    <span className="text-[12px] opacity-65">{activeTopic.label}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {TOPIC_META.map((t, idx) => {
                    const st = CARD_STYLES[t.styleIdx];
                    const selected = activeCategory === t.name;
                    return (
                      <button
                        key={t.name}
                        type="button"
                        onClick={() => {
                          setActiveCategory(selected ? "All" : t.name);
                          setOpenIndices([0, 1]);
                        }}
                        style={{ backgroundColor: st.bg, color: st.ink, ["--card-bg" as string]: st.bg }}
                        className={`cap-card is-visible flex flex-col justify-between rounded-[16px] p-4 text-left cursor-pointer ${
                          selected ? "ring-2 ring-[#FDFDF8]" : "opacity-90 hover:opacity-100"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono-x text-[11px] opacity-60 tabular-nums">{t.num}</span>
                          <span className="font-mono-x text-[10px] opacity-65">{t.metric}</span>
                        </div>
                        <div className="my-2">
                          <FaqDiagram index={idx} height={48} />
                        </div>
                        <div className="font-head text-[14px] font-semibold tracking-[-0.02em]">{t.name}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right 8 cols: Clean hairline accordion ledger */}
              <div className="divide-y divide-[rgba(253,253,248,0.12)] border-b border-[rgba(253,253,248,0.12)] lg:col-span-8">
                {filteredFaqs.map((faq, idx) => {
                  const isOpen = openIndices.includes(idx);
                  return (
                    <div
                      key={faq.q}
                      className="group transition-colors duration-150 hover:bg-[#091612]/60"
                    >
                      <button
                        type="button"
                        onClick={() => toggleIndex(idx)}
                        className="flex w-full items-start justify-between gap-6 py-6 sm:py-7 text-left cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-start gap-5">
                          <span className="font-mono-x mt-1 text-[13px] text-[#94A39C] tabular-nums">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <div className="flex items-center gap-3">
                              <span className="font-mono-x text-[12px] text-[#94A39C]">{faq.category}</span>
                              <span className="font-mono-x text-[11px] text-[var(--accent-loud)]">{faq.stat}</span>
                            </div>
                            <h3 className="font-head mt-1.5 text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.2] font-semibold tracking-[-0.025em] text-[#FDFDF8]">
                              {faq.q}
                            </h3>
                          </div>
                        </div>

                        <div
                          className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                            isOpen
                              ? "border-[var(--accent-loud)] bg-[var(--accent-loud)] text-[#050B09]"
                              : "border-[rgba(253,253,248,0.16)] bg-[#091612] text-[#FDFDF8] group-hover:border-[rgba(253,253,248,0.4)]"
                          }`}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                            className={`transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                          >
                            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                          </svg>
                        </div>
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pb-7 pl-[42px] pr-6">
                            <p className="max-w-[66ch] text-[15px] leading-[1.65] text-[#94A39C]">
                              {faq.a}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Bar */}
        <section className="border-t border-[rgba(253,253,248,0.12)] bg-[#050B09] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-head text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#FDFDF8]">
                Still have a specific question?
              </h2>
              <p className="mt-3 max-w-[48ch] text-[15px] leading-[1.6] text-[#94A39C]">
                We reply within 24 hours. Tell us what you are building and we will schedule a discovery call or send a written technical assessment
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="btn-interactive inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--accent-loud)] px-7 text-[15px] font-medium text-[#050B09] hover:opacity-90"
              >
                Get in touch
                <Arrow size={16} />
              </Link>
              <a
                href="mailto:work.jawwadhussain@gmail.com"
                className="btn-interactive inline-flex h-12 items-center rounded-full border border-[rgba(253,253,248,0.2)] px-6 text-[15px] font-medium text-[#FDFDF8] hover:border-[var(--accent-loud)]"
              >
                work.jawwadhussain@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
