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

interface FAQItem {
  q: string;
  a: string;
  category: "Engagements" | "Technical" | "Commercial" | "Governance";
}

const FAQS: FAQItem[] = [
  {
    category: "Engagements",
    q: "How do engagements typically start?",
    a: "A free 45 minute discovery call, followed within 48 hours by a one page scope, a fixed quote, a delivery date, and the names of the engineers assigned. Once approved, kickoff happens within two weeks and you'll see a working slice in week one.",
  },
  {
    category: "Engagements",
    q: "How long does it take to ship?",
    a: "Most production systems ship in 6 to 12 weeks depending on integration surface and data readiness. Two week discovery sprints are available if you want a working prototype before committing, which is useful for board approval or internal alignment.",
  },
  {
    category: "Technical",
    q: "What models & providers do you work with?",
    a: "We are model agnostic. Default opinions: Anthropic Claude for reasoning and agents, OpenAI GPT-4 for general NLP, and open weights (Llama, Mistral, Qwen) for on-prem and air-gapped deployments. Embedding stacks: OpenAI, Voyage, Cohere, plus open weights alternatives.",
  },
  {
    category: "Technical",
    q: "Do you work on top of our existing stack?",
    a: "Yes. We integrate with your data warehouses (Snowflake, BigQuery, Redshift), vector stores (pgvector, Pinecone, Weaviate), identity providers (Okta, Auth0), and observability stacks (Datadog, Grafana, Honeycomb). We bring opinionated defaults but adapt to your environment.",
  },
  {
    category: "Commercial",
    q: "How is pricing structured?",
    a: "Sprint based fixed scope, or retained pods billed monthly. No hourly billing because we don't want the incentive to drag things out. Quotes are provided up front after discovery, with weekly invoicing during active engagements.",
  },
  {
    category: "Governance",
    q: "What about compliance, data residency, and IP?",
    a: "SOC 2 Type II controls in place and ISO 42001 aligned. Mutual NDA, MSA, and DPA are available on request and usually signed within 24 hours. Data residency covers EU, US, or your VPC. All code and model artifacts are work for hire, so you own everything we build.",
  },
  {
    category: "Engagements",
    q: "What happens after launch?",
    a: "Every engagement ships with handover documentation, runbooks, monitoring dashboards, and a 30 day production support window included at no extra cost. After that, retained pods (1 to 3 days per week of senior AI engineering) are available for ongoing evaluation, fine-tuning, model upgrades, and incident response.",
  },
  {
    category: "Commercial",
    q: "What if the project goes off the rails?",
    a: "Weekly demos catch drift early. If at any point we believe the original scope no longer makes sense, we surface it the same week with a written rescope and the cost implications. No silent overruns, ever.",
  },
  {
    category: "Governance",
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
              <span className="brk">Frequently</span>
              <br />
              <span className="brk">asked</span>
            </h1>

            <div className="mt-8 sm:mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="reveal reveal--blur delay-1 font-head max-w-[28ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.15] font-medium tracking-[-0.02em]">
                No sales fluff. Honest answers on how we ship production AI
              </p>
              <div className="reveal reveal--blur delay-2 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="btn-interactive inline-flex h-14 items-center gap-2.5 rounded-full bg-[#050B09] px-8 text-[17px] font-medium text-[#FDFDF8] hover:opacity-90"
                >
                  Ask a question
                  <Arrow size={18} />
                </Link>
                <Link
                  href="/services"
                  className="btn-interactive inline-flex h-14 items-center rounded-full border border-[#050B09] px-8 text-[17px] font-medium hover:bg-[#050B09] hover:text-[#FDFDF8]"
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
                ["100%", "IP ownership"],
                ["<24h", "quote turnaround"],
                ["Fixed", "price and timeline"],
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

        {/* ACCORDION CONTENT: Dark section */}
        <section className="bg-[#050B09] py-24 lg:py-32">
          <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
            {/* Category Filter Pills */}
            <div className="reveal reveal--up flex flex-wrap gap-2 pb-12">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-5 py-2 text-[14px] font-medium transition-all duration-200 cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[var(--accent-loud)] text-[#050B09] scale-[1.02]"
                      : "border border-[rgba(253,253,248,0.14)] bg-[#091612] text-[#A9B8B1] hover:text-[#FDFDF8] hover:border-[rgba(253,253,248,0.28)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="divide-y divide-[rgba(253,253,248,0.14)] border-y border-[rgba(253,253,248,0.14)]">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openIndices.includes(idx);
                return (
                  <div
                    key={faq.q}
                    className={`reveal reveal--up delay-${(idx % 4) + 1} group transition-colors duration-200 hover:bg-[#091612]/40`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleIndex(idx)}
                      className="flex w-full items-start justify-between gap-6 py-8 text-left cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start gap-5">
                        <span className="font-mono-x mt-1 text-[13px] text-[#94A39C]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <span className="font-mono-x text-[12px] text-[var(--accent-loud)]">
                            {faq.category}
                          </span>
                          <h2 className="font-head mt-1 text-[clamp(1.25rem,2.5vw,1.85rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-[#FDFDF8] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent-loud)]">
                            {faq.q}
                          </h2>
                        </div>
                      </div>

                      <div
                        className={`mt-1.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-250 ${
                          isOpen
                            ? "border-[var(--accent-loud)] bg-[var(--accent-loud)] text-[#050B09]"
                            : "border-[rgba(253,253,248,0.16)] bg-[#0A1D17] text-[#FDFDF8] group-hover:border-[var(--accent-loud)]"
                        }`}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          className={`transition-transform duration-300 ease-out ${isOpen ? "rotate-45" : ""}`}
                        >
                          <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                      </div>
                    </button>

                    {/* Smooth CSS Grid Accordion Transition */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-8 pl-[46px] pr-8 sm:pl-[52px]">
                          <p className="max-w-[70ch] text-[16px] leading-[1.65] text-[#94A39C]">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Still have questions banner */}
            <div className="reveal reveal--scale scan mt-20 rounded-3xl border border-[rgba(253,253,248,0.14)] bg-[#091612] p-8 sm:p-12">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <span className="font-mono-x text-[13px] text-[var(--accent-loud)]">
                    Still curious?
                  </span>
                  <h3 className="font-head mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-[#FDFDF8]">
                    Still have questions?
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-[16px] text-[#94A39C]">
                    We reply within 24 hours. Tell us what you&apos;re building and we&apos;ll schedule a discovery call or send a written technical assessment.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="btn-interactive inline-flex h-13 items-center rounded-full bg-[var(--accent-loud)] px-7 text-[16px] font-medium text-[#050B09] hover:opacity-90"
                  >
                    Get in touch
                  </Link>
                  <a
                    href="mailto:work.jawwadhussain@gmail.com"
                    className="btn-interactive inline-flex h-13 items-center rounded-full border border-[rgba(253,253,248,0.2)] bg-[#12302A] px-7 text-[16px] font-medium text-[#FDFDF8] hover:border-[var(--accent-loud)]"
                  >
                    work.jawwadhussain@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
