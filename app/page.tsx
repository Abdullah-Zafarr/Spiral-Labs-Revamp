"use client";

import React, { useState } from "react";

type Accent = "jade" | "punk" | "gold";
const ACCENTS: Accent[] = ["jade", "punk", "gold"];
const ACCENT_HEX: Record<Accent, string> = {
  jade: "#60FD60",
  punk: "#CEF302",
  gold: "#ECB159",
};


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
      <main id="top">
        <section className="py-24 text-center">
          <Mark />
          <h1 className="text-4xl font-bold mt-4">Spiral Lab</h1>
        </section>
      </main>
    </div>
  );
}