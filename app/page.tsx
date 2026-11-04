"use client";

import React, { useState } from "react";

type Accent = "jade" | "punk" | "gold";
const ACCENTS: Accent[] = ["jade", "punk", "gold"];
const ACCENT_HEX: Record<Accent, string> = {
  jade: "#60FD60",
  punk: "#CEF302",
  gold: "#ECB159",
};


export default function Page() {
  const [accent, setAccent] = useState<Accent>("jade");
  const nextAccent = () =>
    setAccent(ACCENTS[(ACCENTS.indexOf(accent) + 1) % ACCENTS.length]);

  return (
    <div data-accent={accent} className="min-h-screen bg-[#050B09] text-[#FDFDF8]">
      <main id="top">
        <section className="py-24 text-center">
          <h1 className="text-4xl font-bold">Spiral Lab</h1>
        </section>
      </main>
    </div>
  );
}