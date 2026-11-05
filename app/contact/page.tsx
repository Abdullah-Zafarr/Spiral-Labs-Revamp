"use client";

import React, { useState, useEffect } from "react";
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
      <path d="M75 18 C30 8, 12 40, 25 75 C35 105, 82 105, 85 65 C88 28, 45 42, 38 68 C35 80, 42 100, 52 118" pathLength="1" />
      <path d="M40 106 L52 118 L64 104" pathLength="1" />
    </svg>
  );
}

const REGIONS = [
  "USA",
  "Europe",
  "Middle East & North Africa (MENA)",
  "Kingdom of Saudi Arabia",
  "Canada",
  "Australia & New Zealand",
  "Asia",
  "Rest of World",
];

const SERVICES = [
  "Autonomous Agents",
  "Conversational AI",
  "Predictive ML",
  "RAG & Knowledge",
  "Computer Vision",
  "Evaluation Suites",
  "MLOps & Infrastructure",
  "Custom Builds",
  "Discovery Sprint",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    website: "",
    region: "USA",
    service: "Autonomous Agents",
    details: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const svc = params.get("service");
    if (svc && SERVICES.includes(svc)) {
      setFormData((prev) => ({ ...prev, service: svc }));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
              <span className="brk">Let&apos;s talk</span>
              <br />
              <span className="brk">business</span>
            </h1>

            <div className="mt-8 sm:mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="reveal reveal--blur delay-1 font-head max-w-[28ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.15] font-medium tracking-[-0.02em]">
                Tell us what you&apos;re building. We reply within 24 hours with a written technical answer or a discovery slot
              </p>
              <div className="reveal reveal--up delay-2 flex flex-wrap gap-3">
                <a
                  href="#inquiry"
                  className="btn-interactive inline-flex h-14 items-center gap-2.5 rounded-full bg-[#050B09] px-8 text-[17px] font-medium text-[#FDFDF8]"
                >
                  Fill brief below
                </a>
                <a
                  href="mailto:work.jawwadhussain@gmail.com"
                  className="btn-interactive inline-flex h-14 items-center rounded-full border border-[#050B09] px-8 text-[17px] font-medium hover:bg-[#050B09] hover:text-[#FDFDF8]"
                >
                  work.jawwadhussain@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Ticker Bar */}
          <div className="reveal reveal--up delay-3 relative mt-8 sm:mt-10 lg:mt-12 border-t border-[#050B09]/25 pb-10 sm:pb-12 lg:pb-14">
            <dl className="mx-auto grid max-w-[1440px] grid-cols-3 px-6 lg:px-10">
              {[
                ["<24h", "written response"],
                ["100%", "mutual NDA by default"],
                ["Fixed", "scope and timeline"],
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

        {/* Content Section: Info + Form */}
        <section id="inquiry" className="bg-[#050B09] py-20 lg:py-28">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
              {/* Left Column: Direct Contacts */}
              <div className="space-y-12 lg:col-span-5">
                <div className="reveal reveal--up">
                  <h2 className="font-head text-[28px] font-bold tracking-[-0.03em] text-[#FDFDF8]">
                    Studio &amp; offices
                  </h2>
                  <p className="mt-2 text-[15px] text-[#94A39C]">
                    We work with enterprise and growth teams across EU, US, and MENA.
                  </p>
                </div>

                <div className="reveal reveal--left delay-1 scan space-y-8 rounded-3xl border border-[rgba(253,253,248,0.14)] bg-[#091612] p-8 transition-colors duration-300 hover:border-[rgba(253,253,248,0.28)]">
                  <div>
                    <div className="font-mono-x text-[13px] text-[var(--accent-loud)]">
                      Studio, Pakistan
                    </div>
                    <div className="mt-1 font-head text-[18px] font-semibold text-[#FDFDF8]">
                      Lahore, Punjab, Pakistan
                    </div>
                    <a
                      href="tel:+923045480586"
                      className="font-mono-x mt-1 block text-[14px] text-[#94A39C] transition-colors duration-200 hover:text-[var(--accent-loud)]"
                    >
                      +92 304 548 0586
                    </a>
                  </div>

                  <div className="border-t border-[rgba(253,253,248,0.1)] pt-6">
                    <div className="font-mono-x text-[13px] text-[var(--accent-loud)]">
                      Office, USA
                    </div>
                    <div className="mt-1 font-head text-[18px] font-semibold text-[#FDFDF8]">
                      30 N Gould St #34523, Sheridan, WY 82801
                    </div>
                    <a
                      href="tel:+13070000000"
                      className="font-mono-x mt-1 block text-[14px] text-[#94A39C] transition-colors duration-200 hover:text-[var(--accent-loud)]"
                    >
                      +1 (307) 000 0000
                    </a>
                  </div>

                  <div className="border-t border-[rgba(253,253,248,0.1)] pt-6">
                    <div className="font-mono-x text-[13px] text-[var(--accent-loud)]">
                      Direct email
                    </div>
                    <a
                      href="mailto:work.jawwadhussain@gmail.com"
                      className="mt-1 block text-[15px] text-[#FDFDF8] underline decoration-[var(--accent-loud)] decoration-2 underline-offset-4 transition-colors duration-200 hover:text-[var(--accent-loud)]"
                    >
                      work.jawwadhussain@gmail.com
                    </a>
                  </div>

                  <div className="border-t border-[rgba(253,253,248,0.1)] pt-6">
                    <div className="font-mono-x text-[13px] text-[var(--accent-loud)]">
                      Working hours
                    </div>
                    <div className="mt-1 text-[14px] text-[#FDFDF8]">
                      Monday to Friday, 10:00am to 7:00pm PKT
                    </div>
                    <div className="text-[12px] text-[#94A39C]">
                      UTC+5, overlaps EU mornings and US evenings
                    </div>
                  </div>
                </div>

                <div className="reveal reveal--left delay-2 scan rounded-2xl border border-[rgba(253,253,248,0.1)] bg-[#07130F] p-6 transition-colors duration-300 hover:border-[rgba(253,253,248,0.24)]">
                  <div className="font-head text-[16px] font-semibold text-[#FDFDF8]">
                    Confidential by default
                  </div>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#94A39C]">
                    All initial consultations are protected under mutual NDA. We do not disclose system architectures, codebases, or models without explicit written permission.
                  </p>
                </div>
              </div>

              {/* Right Column: Interactive Form */}
              <div className="lg:col-span-7">
                <div className="reveal reveal--right delay-2 scan rounded-3xl border border-[rgba(253,253,248,0.14)] bg-[#091612] p-8 sm:p-12 transition-colors duration-300 hover:border-[rgba(253,253,248,0.28)]">
                  {submitted ? (
                    <div className="py-16 text-center">
                      <div
                        className="font-mono-x mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[rgba(253,253,248,0.2)] bg-[#050B09] text-[20px]"
                        style={{ color: "var(--accent-loud)" }}
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <h2 className="font-head mt-6 text-[32px] font-bold text-[#FDFDF8]">
                        Thanks, we&apos;ve got it
                      </h2>
                      <p className="mx-auto mt-3 max-w-[44ch] text-[16px] text-[#94A39C]">
                        We review every project brief personally. A senior engineer will respond within 24 hours with either a discovery call slot or a written technical answer.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="btn-interactive mt-8 inline-flex h-12 items-center rounded-full border border-[rgba(253,253,248,0.2)] px-6 text-[14px] font-medium text-[#FDFDF8] hover:border-[var(--accent-loud)] cursor-pointer"
                      >
                        Submit another brief
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <h2 className="font-head text-[28px] font-bold tracking-[-0.03em] text-[#FDFDF8]">
                        Project discovery brief
                      </h2>
                      <p className="text-[14px] text-[#94A39C]">
                        Fields marked with * are required. We guarantee an answer within 24 hours.
                      </p>

                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                          <label className="font-mono-x block text-[13px] text-[#94A39C]">
                            Full name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Alex Morgan"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="mt-2 w-full rounded-xl border border-[rgba(253,253,248,0.14)] bg-[#050B09] px-4 py-3 text-[15px] text-[#FDFDF8] transition-colors duration-200 placeholder:text-[#4E5D56] focus:border-[var(--accent-loud)] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="font-mono-x block text-[13px] text-[#94A39C]">
                            Work email *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="alex@company.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="mt-2 w-full rounded-xl border border-[rgba(253,253,248,0.14)] bg-[#050B09] px-4 py-3 text-[15px] text-[#FDFDF8] transition-colors duration-200 placeholder:text-[#4E5D56] focus:border-[var(--accent-loud)] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                          <label className="font-mono-x block text-[13px] text-[#94A39C]">
                            Phone number *
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="+1 (555) 012 3456"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="mt-2 w-full rounded-xl border border-[rgba(253,253,248,0.14)] bg-[#050B09] px-4 py-3 text-[15px] text-[#FDFDF8] transition-colors duration-200 placeholder:text-[#4E5D56] focus:border-[var(--accent-loud)] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="font-mono-x block text-[13px] text-[#94A39C]">
                            Company name
                          </label>
                          <input
                            type="text"
                            placeholder="Acme Corp"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="mt-2 w-full rounded-xl border border-[rgba(253,253,248,0.14)] bg-[#050B09] px-4 py-3 text-[15px] text-[#FDFDF8] transition-colors duration-200 placeholder:text-[#4E5D56] focus:border-[var(--accent-loud)] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                          <label className="font-mono-x block text-[13px] text-[#94A39C]">
                            Region *
                          </label>
                          <select
                            value={formData.region}
                            onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                            className="mt-2 w-full rounded-xl border border-[rgba(253,253,248,0.14)] bg-[#050B09] px-4 py-3 text-[15px] text-[#FDFDF8] transition-colors duration-200 focus:border-[var(--accent-loud)] focus:outline-none"
                          >
                            {REGIONS.map((r) => (
                              <option key={r} value={r} className="bg-[#050B09]">
                                {r}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="font-mono-x block text-[13px] text-[#94A39C]">
                            Primary capability *
                          </label>
                          <select
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                            className="mt-2 w-full rounded-xl border border-[rgba(253,253,248,0.14)] bg-[#050B09] px-4 py-3 text-[15px] text-[#FDFDF8] transition-colors duration-200 focus:border-[var(--accent-loud)] focus:outline-none"
                          >
                            {SERVICES.map((s) => (
                              <option key={s} value={s} className="bg-[#050B09]">
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="font-mono-x block text-[13px] text-[#94A39C]">
                          Project details &amp; constraints *
                        </label>
                        <textarea
                          required
                          rows={4}
                          placeholder="What problem are you looking to solve? What models, data sources, or latency requirements are you targeting?"
                          value={formData.details}
                          onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                          className="mt-2 w-full rounded-xl border border-[rgba(253,253,248,0.14)] bg-[#050B09] px-4 py-3 text-[15px] text-[#FDFDF8] transition-colors duration-200 placeholder:text-[#4E5D56] focus:border-[var(--accent-loud)] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn-interactive inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[var(--accent-loud)] text-[17px] font-semibold text-[#050B09] cursor-pointer"
                      >
                        Submit project brief
                        <Arrow size={18} />
                      </button>
                    </form>
                  )}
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
