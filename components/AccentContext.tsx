"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Accent = "jade" | "punk" | "gold";
export const ACCENTS: Accent[] = ["jade", "punk", "gold"];
export const ACCENT_HEX: Record<Accent, string> = {
  jade: "#60FD60",
  punk: "#CEF302",
  gold: "#ECB159",
};

interface AccentContextType {
  accent: Accent;
  setAccent: (accent: Accent) => void;
  nextAccent: () => void;
}

const AccentContext = createContext<AccentContextType>({
  accent: "jade",
  setAccent: () => {},
  nextAccent: () => {},
});

export function AccentProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccentState] = useState<Accent>("jade");

  useEffect(() => {
    const saved = localStorage.getItem("spiral-accent") as Accent;
    if (saved && ACCENTS.includes(saved)) {
      setAccentState(saved);
      document.documentElement.setAttribute("data-accent", saved);
    } else {
      document.documentElement.setAttribute("data-accent", "jade");
    }
  }, []);

  const setAccent = (newAccent: Accent) => {
    setAccentState(newAccent);
    localStorage.setItem("spiral-accent", newAccent);
    document.documentElement.setAttribute("data-accent", newAccent);
  };

  const nextAccent = () => {
    const next = ACCENTS[(ACCENTS.indexOf(accent) + 1) % ACCENTS.length];
    setAccent(next);
  };

  return (
    <AccentContext.Provider value={{ accent, setAccent, nextAccent }}>
      <div data-accent={accent} className="min-h-screen bg-[#050B09] text-[#FDFDF8]">
        {children}
      </div>
    </AccentContext.Provider>
  );
}

export const useAccent = () => useContext(AccentContext);
