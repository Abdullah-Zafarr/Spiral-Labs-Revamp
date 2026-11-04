"use client";

import React, { useState } from "react";

type Accent = "jade" | "punk" | "gold";
const ACCENTS: Accent[] = ["jade", "punk", "gold"];
const ACCENT_HEX: Record<Accent, string> = {
  jade: "#60FD60",
  punk: "#CEF302",
  gold: "#ECB159",
};


const NAV: { label: string; href: string; chevron?: boolean }[] = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#footer" },
  { label: "Why us", href: "#engage", chevron: true },
  { label: "FAQ", href: "#footer" },
  { label: "Join us", href: "#footer", chevron: true },
];


function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 4.5 6 7.5l3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Mark() {
  return (
    <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-[12px] bg-[#032D42]/90 border border-[#2D9C57]/40 shadow-sm transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
      <img
        src="/icon.png"
        alt="Spiral Lab"
        width={28}
        height={28}
        className="h-7 w-7 object-contain"
      />
    </span>
  );
}


export default function Page() {
  const [accent, setAccent] = useState<Accent>("jade");
  const nextAccent = () =>
    setAccent(ACCENTS[(ACCENTS.indexOf(accent) + 1) % ACCENTS.length]);

  return (
    <div data-accent={accent} className="min-h-screen bg-[#050B09] text-[#FDFDF8]">
      {/* NAV: floating pill */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between rounded-[34px] border border-[rgba(253,253,248,0.16)] bg-[#0A1D17]/90 pr-2 pl-3 backdrop-blur-md">
          <a href="#top" aria-label="Spiral Lab home" className="flex items-center gap-3 group">
            <Mark />
            <span className="font-head text-[17px] font-semibold tracking-normal text-[#FDFDF8] transition-colors group-hover:text-[var(--accent-loud)]">
              Spiral Lab
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[15px] font-medium text-[#A9B8B1] transition-colors duration-150 hover:text-[#FDFDF8]"
              >
                {item.label}
                {item.chevron && <Chevron />}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={nextAccent}
              aria-label={`Accent color: ${accent}. Click to switch.`}
              title="Switch accent color"
              className="relative hidden h-10 w-[72px] items-center rounded-full border border-[rgba(253,253,248,0.1)] bg-[#12302A] p-1 sm:flex"
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#050B09] transition-transform duration-200"
                style={{
                  backgroundColor: ACCENT_HEX[accent],
                  transform: `translateX(${ACCENTS.indexOf(accent) * 12}px)`,
                  transitionTimingFunction: "var(--ease)",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                  <path d="M11.5 8.6A5 5 0 0 1 5.4 2.5a5 5 0 1 0 6.1 6.1Z" />
                </svg>
              </span>
            </button>
            <a
              href="#cta"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#EEF1EC] px-6 text-[16px] font-medium text-[#050B09] transition-colors duration-150 hover:bg-[var(--accent-loud)]"
            >
              Get in touch
              <Arrow />
            </a>
          </div>
        </div>
      </header>

      <main id="top">

        <section className="py-24 text-center">
          <h1 className="text-4xl font-bold">Spiral Lab</h1>
        </section>
      </main>
    </div>
  );
}