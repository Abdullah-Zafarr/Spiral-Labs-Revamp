"use client";

import React, { useState } from "react";
import {
  PythonLogo,
  JavaScriptLogo,
  TypeScriptLogo,
  ReactLogo,
  NextjsLogo,
  SwiftLogo,
  NodejsLogo,
  PyTorchLogo,
  TensorFlowLogo,
  DockerLogo,
  AWSLogo,
  GoLogo,
} from "./tech-logos";

export interface TechItem {
  id: string;
  name: string;
  glowColor: string;
  logo: React.ComponentType<{ className?: string }>;
}

export const TECH_STACK: TechItem[] = [
  {
    id: "python",
    name: "Python",
    glowColor: "#FFD438",
    logo: PythonLogo,
  },
  {
    id: "javascript",
    name: "JavaScript",
    glowColor: "#F7DF1E",
    logo: JavaScriptLogo,
  },
  {
    id: "typescript",
    name: "TypeScript",
    glowColor: "#3178C6",
    logo: TypeScriptLogo,
  },
  {
    id: "react",
    name: "React",
    glowColor: "#61DAFB",
    logo: ReactLogo,
  },
  {
    id: "nextjs",
    name: "Next.js",
    glowColor: "#60FD60",
    logo: NextjsLogo,
  },
  {
    id: "swift",
    name: "Swift",
    glowColor: "#FA7343",
    logo: SwiftLogo,
  },
  {
    id: "nodejs",
    name: "Node.js",
    glowColor: "#5FA04E",
    logo: NodejsLogo,
  },
  {
    id: "pytorch",
    name: "PyTorch",
    glowColor: "#EE4C2C",
    logo: PyTorchLogo,
  },
  {
    id: "tensorflow",
    name: "TensorFlow",
    glowColor: "#FFA800",
    logo: TensorFlowLogo,
  },
  {
    id: "docker",
    name: "Docker",
    glowColor: "#2496ED",
    logo: DockerLogo,
  },
  {
    id: "aws",
    name: "AWS",
    glowColor: "#FF9900",
    logo: AWSLogo,
  },
  {
    id: "go",
    name: "Go",
    glowColor: "#00ADD8",
    logo: GoLogo,
  },
];

export default function BuiltWithSection() {
  const [activeIds, setActiveIds] = useState<string[]>([]);

  const toggleLogo = (id: string) => {
    setActiveIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="built-with"
      className="relative bg-[#050B09] py-16 sm:py-20 lg:py-24 text-[#FDFDF8]"
    >
      <div className="relative mx-auto max-w-[1240px] px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal reveal--up flex flex-col items-center text-center">
          <span className="font-mono-x text-[13px] font-medium text-[#94A39C]">
            Built with
          </span>

          <h2 className="font-head mt-3 text-[clamp(1.5rem,2.8vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.035em] text-[#FDFDF8]">
            The languages, frameworks, and platforms we ship on
          </h2>
        </div>

        {/* 12-Logo Grid (2 rows of 6 on desktop, 3 rows of 4 on tablet, 2 cols on mobile) */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
          {TECH_STACK.map((item, idx) => {
            const isGlowing = activeIds.includes(item.id);
            const LogoComponent = item.logo;
            const delayClass = `delay-${(idx % 6) + 1}`;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleLogo(item.id)}
                aria-pressed={isGlowing}
                aria-label={`${item.name}: ${isGlowing ? "Glowing. Click to turn off." : "Click to ignite glowing effect."}`}
                className={`reveal reveal--scale scan ${delayClass} group relative flex flex-col items-center justify-center rounded-[20px] p-5 sm:p-6 transition-all duration-300 ease-out select-none cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-loud)] ${
                  isGlowing
                    ? "bg-[#0A1A14] border-2 shadow-xl -translate-y-1"
                    : "bg-[#091612] border border-[rgba(253,253,248,0.08)] hover:bg-[#0D221B] hover:border-[rgba(253,253,248,0.18)] hover:-translate-y-1"
                }`}
                style={{
                  borderColor: isGlowing ? item.glowColor : undefined,
                  boxShadow: isGlowing
                    ? `0 0 26px ${item.glowColor}35, 0 8px 20px rgba(0,0,0,0.5), inset 0 0 16px ${item.glowColor}15`
                    : undefined,
                }}
              >
                {/* Logo wrapper */}
                <div
                  className={`relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center transition-all duration-300 ${
                    isGlowing ? "scale-110" : "group-hover:scale-105"
                  }`}
                  style={{
                    filter: isGlowing
                      ? `drop-shadow(0 0 10px ${item.glowColor}) drop-shadow(0 0 20px ${item.glowColor}99)`
                      : undefined,
                  }}
                >
                  <LogoComponent className="h-11 w-11 sm:h-12 sm:w-12 transition-transform duration-200" />
                </div>

                {/* Technology Name */}
                <span
                  className={`mt-3.5 text-[13px] sm:text-[14px] font-medium transition-colors duration-200 ${
                    isGlowing
                      ? "text-[#FDFDF8] font-semibold"
                      : "text-[#94A39C] group-hover:text-[#FDFDF8]"
                  }`}
                >
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
