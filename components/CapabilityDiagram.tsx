import React from "react";

/* Flat fills from the site palette only. The first uses the live accent so the nav toggle still recolors it */
export const CARD_STYLES = [
  { bg: "#60FD60", ink: "#050B09" },
  { bg: "#0D3B2E", ink: "#FDFDF8" },
  { bg: "#ECB159", ink: "#050B09" },
  { bg: "#FDFDF8", ink: "#050B09" },
  { bg: "#091612", ink: "#FDFDF8", hairline: true },
  { bg: "#CEF302", ink: "#050B09" },
  { bg: "#BDF5BD", ink: "#050B09" },
  { bg: "#0D3B2E", ink: "#FDFDF8" },
];

function Node({ x, y, w, label, i = 0 }: { x: number; y: number; w: number; label: string; i?: number }) {
  return (
    <g className="cap-seq" style={{ ["--i" as string]: i }}>
      <rect x={x - w / 2} y={y - 11} width={w} height={22} rx={11} fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeOpacity="0.5" />
      <text x={x} y={y + 3.5} textAnchor="middle" fontSize="10" fontWeight="500" fill="currentColor" stroke="none">{label}</text>
    </g>
  );
}

export function CapabilityDiagram({ index, height = 112, center = false }: { index: number; height?: number; center?: boolean }) {
  const common = { viewBox: "0 0 260 140", width: "100%", height, preserveAspectRatio: center ? "xMidYMid meet" : "xMinYMid meet", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  const seq = (i: number) => ({ className: "cap-seq", style: { ["--i" as string]: i } });
  switch (index) {
    case 0: // agents: plan, call tools, verify
      return (
        <svg {...common}>
          <path className="cap-flow" d="M130 70 L55 28 M130 70 L205 28 M130 70 L55 112 M130 70 L205 112" strokeOpacity="0.55" strokeDasharray="4 5" />
          <circle className="cap-pulse" cx="130" cy="70" r="22" fill="currentColor" stroke="none" />
          <path d="M122 70l6 6 11-12" stroke="var(--card-bg)" strokeWidth="2.5" />
          <Node x={55} y={28} w={54} label="Plan" i={0} />
          <Node x={205} y={28} w={54} label="Tools" i={1} />
          <Node x={205} y={112} w={54} label="Verify" i={2} />
          <Node x={55} y={112} w={54} label="Output" i={3} />
        </svg>
      );
    case 1: // conversation
      return (
        <svg {...common}>
          <g {...seq(0)}>
            <rect x="24" y="14" width="140" height="40" rx="14" fill="currentColor" fillOpacity="0.12" strokeOpacity="0.5" />
            <path d="M42 30h86M42 40h56" strokeOpacity="0.6" />
          </g>
          <g {...seq(1)}>
            <rect x="96" y="64" width="140" height="40" rx="14" fill="currentColor" stroke="none" />
            <path d="M114 80h86M114 90h50" stroke="var(--card-bg)" />
          </g>
          <g {...seq(2)} fill="currentColor" stroke="none">
            <circle cx="36" cy="124" r="3" /><circle cx="47" cy="124" r="3" fillOpacity="0.6" /><circle cx="58" cy="124" r="3" fillOpacity="0.3" />
          </g>
        </svg>
      );
    case 2: // forecast line
      return (
        <svg {...common}>
          <path d="M20 118H240M20 78H240M20 38H240" strokeOpacity="0.15" />
          <path className="cap-draw" d="M20 108 C50 100 70 84 100 82 S140 70 160 54" strokeWidth="2.5" />
          <path className="cap-flow" d="M160 54 C185 44 210 34 240 22" strokeDasharray="4 5" strokeOpacity="0.6" />
          <circle className="cap-pulse" cx="160" cy="54" r="5" fill="currentColor" stroke="none" />
        </svg>
      );
    case 3: // retrieval with citation
      return (
        <svg {...common}>
          {[0, 1, 2].map((i) => (
            <g key={i} {...seq(i)}>
              <rect x={20} y={14 + i * 40} width={78} height={30} rx={8} fill="currentColor" fillOpacity="0.12" strokeOpacity="0.5" />
              <path d={`M32 ${29 + i * 40}h38`} strokeOpacity="0.6" />
            </g>
          ))}
          <path className="cap-flow" d="M104 29 C140 29 140 70 162 70 M104 69 L162 70 M104 109 C140 109 140 70 162 70" strokeOpacity="0.45" strokeDasharray="4 5" />
          <rect className="cap-pulse" x="162" y="48" width="84" height="44" rx="12" fill="currentColor" stroke="none" />
          <path d="M176 64h40M176 76h24" stroke="var(--card-bg)" />
          <text x="226" y="82" fontSize="10" fontWeight="600" fill="var(--card-bg)" stroke="none">[1]</text>
        </svg>
      );
    case 4: // detection box
      return (
        <svg {...common}>
          <rect x="30" y="16" width="200" height="108" rx="12" strokeOpacity="0.35" />
          <path d="M70 100c0-22 14-34 30-34s30 12 30 34M100 66a14 14 0 1 0 0-.1" strokeOpacity="0.6" />
          <g className="cap-scan">
            <path d="M150 50V40h10M200 50V40h-10M150 100v10h10M200 100v10h-10" strokeWidth="2.5" />
            <rect x="150" y="50" width="50" height="50" rx="4" strokeOpacity="0.5" />
            <circle cx="175" cy="75" r="5" fill="currentColor" stroke="none" />
          </g>
        </svg>
      );
    case 5: // checks pipeline
      return (
        <svg {...common}>
          <path d="M44 62H216" strokeOpacity="0.5" />
          {[44, 98, 152, 206].map((x, i) => (
            <g key={x} {...seq(i)}>
              <circle cx={x} cy={62} r={15} fill={i < 3 ? "currentColor" : "none"} stroke="currentColor" />
              {i < 3 && <path d={`M${x - 6} 62l4 4 8-8`} stroke="var(--card-bg)" strokeWidth="2.5" />}
            </g>
          ))}
          {["Test", "Drift", "Gate", "Ship"].map((t, i) => (
            <text key={t} x={44 + i * 54} y={104} textAnchor="middle" fontSize="10" fontWeight="500" fill="currentColor" stroke="none">{t}</text>
          ))}
        </svg>
      );
    case 6: // clouds
      return (
        <svg {...common}>
          <path className="cap-flow" d="M68 70H192" strokeOpacity="0.55" strokeDasharray="4 5" />
          {[40, 130, 220].map((x, i) => (
            <g key={x} {...seq(i)}>
              <rect x={x - 28} y={34} width={56} height={60} rx={10} fill="currentColor" fillOpacity="0.12" strokeOpacity="0.5" />
              <path d={`M${x - 16} 52h32M${x - 16} 64h32M${x - 16} 76h20`} strokeOpacity="0.55" />
              <text x={x} y={116} textAnchor="middle" fontSize="10" fontWeight="500" fill="currentColor" stroke="none">{["AWS", "GCP", "Azure"][i]}</text>
            </g>
          ))}
        </svg>
      );
    default: // custom build window
      return (
        <svg {...common}>
          <rect x="30" y="14" width="200" height="110" rx="12" fill="currentColor" fillOpacity="0.12" strokeOpacity="0.5" />
          <path d="M30 40H230" strokeOpacity="0.4" />
          <circle cx="46" cy="27" r="3" fill="currentColor" stroke="none" />
          <circle cx="58" cy="27" r="3" fill="currentColor" fillOpacity="0.5" stroke="none" />
          <path className="cap-draw" d="M50 62h60" strokeWidth="3" />
          <path className="cap-draw" d="M50 78h110M50 92h80" strokeOpacity="0.55" />
        </svg>
      );
  }
}
