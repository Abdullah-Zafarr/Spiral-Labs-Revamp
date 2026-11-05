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


export function WorkDiagram({ index, height = 112, center = false }: { index: number; height?: number; center?: boolean }) {
  const common = { viewBox: "0 0 260 140", width: "100%", height, preserveAspectRatio: center ? "xMidYMid meet" : "xMinYMid meet", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  const seq = (i: number) => ({ className: "cap-seq", style: { ["--i" as string]: i } });
  switch (index) {
    case 0: // Wellbeing Wizard: adaptive multi-agent curriculum path
      return (
        <svg {...common}>
          <path className="cap-flow" d="M46 70 C85 70 85 32 130 32 C175 32 175 70 214 70 M46 70 C85 70 85 108 130 108 C175 108 175 70 214 70" strokeOpacity="0.5" strokeDasharray="4 5" />
          <Node x={46} y={70} w={54} label="Intake" i={0} />
          <Node x={130} y={32} w={62} label="Tutor AI" i={1} />
          <Node x={130} y={108} w={62} label="Guardrail" i={2} />
          <circle className="cap-pulse" cx="214" cy="70" r="18" fill="currentColor" stroke="none" />
          <path d="M207 70l5 5 9-10" stroke="var(--card-bg)" strokeWidth="2.3" />
        </svg>
      );
    case 1: // Public Affairs: semantic search & entity linking over 2.4M docs
      return (
        <svg {...common}>
          {[0, 1, 2].map((i) => (
            <g key={i} {...seq(i)}>
              <rect x={22} y={18 + i * 36} width={68} height={26} rx={6} fill="currentColor" fillOpacity="0.12" strokeOpacity="0.5" />
              <path d={`M32 ${31 + i * 36}h36`} strokeOpacity="0.6" />
            </g>
          ))}
          <path className="cap-flow" d="M90 31 L148 70 M90 67 L148 70 M90 103 L148 70" strokeOpacity="0.45" strokeDasharray="4 5" />
          <circle className="cap-pulse" cx="156" cy="70" r="16" fill="currentColor" stroke="none" />
          <path d="M172 70H202" strokeOpacity="0.5" />
          <Node x={222} y={48} w={52} label="Entity" i={1} />
          <Node x={222} y={92} w={52} label="Policy" i={2} />
        </svg>
      );
    case 2: // Healthcare Patient Flow: real-time telemetry wave + routing
      return (
        <svg {...common}>
          <rect x="20" y="18" width="220" height="104" rx="12" fill="currentColor" fillOpacity="0.08" strokeOpacity="0.4" />
          <path className="cap-draw" d="M36 74 H78 L92 42 L108 98 L124 58 L138 74 H224" strokeWidth="2.2" />
          <circle className="cap-pulse" cx="224" cy="74" r="5" fill="currentColor" stroke="none" />
          <text x="40" y="38" fontSize="10" fontWeight="500" fill="currentColor" stroke="none" opacity="0.65">HIPAA telemetry</text>
          <text x="184" y="38" fontSize="10" fontWeight="600" fill="currentColor" stroke="none">Live</text>
        </svg>
      );
    case 3: // Hoopoe: Web + Native synchronized clients
      return (
        <svg {...common}>
          <g {...seq(0)}>
            <rect x="22" y="26" width="112" height="78" rx="10" fill="currentColor" fillOpacity="0.12" strokeOpacity="0.5" />
            <path d="M22 44H134" strokeOpacity="0.35" />
            <path d="M38 62h54M38 76h38" strokeOpacity="0.6" />
          </g>
          <path className="cap-flow" d="M134 65H174" strokeDasharray="4 5" strokeOpacity="0.6" />
          <g {...seq(1)}>
            <rect x="174" y="20" width="60" height="96" rx="12" fill="currentColor" stroke="none" />
            <path d="M190 48h28M190 62h20M190 76h24" stroke="var(--card-bg)" strokeWidth="2" />
            <circle cx="204" cy="100" r="3" fill="var(--card-bg)" stroke="none" />
          </g>
        </svg>
      );
    default: // iSMS Report Hub: OCR + 4 AI subsystems
      return (
        <svg {...common}>
          <g className="cap-scan">
            <rect x="26" y="22" width="76" height="96" rx="8" fill="currentColor" fillOpacity="0.12" strokeOpacity="0.5" />
            <path d="M40 44h48M40 60h48M40 76h32M40 92h40" strokeOpacity="0.6" />
          </g>
          <path className="cap-flow" d="M102 70H142" strokeDasharray="4 5" strokeOpacity="0.55" />
          <Node x={172} y={44} w={54} label="OCR" i={0} />
          <Node x={228} y={44} w={48} label="Eval" i={1} />
          <Node x={172} y={96} w={54} label="Grade" i={2} />
          <Node x={228} y={96} w={48} label="Audit" i={3} />
        </svg>
      );
  }
}

export function PrincipleDiagram({ index, height = 104, center = false }: { index: number; height?: number; center?: boolean }) {
  const common = { viewBox: "0 0 260 140", width: "100%", height, preserveAspectRatio: center ? "xMidYMid meet" : "xMinYMid meet", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  const seq = (i: number) => ({ className: "cap-seq", style: { ["--i" as string]: i } });
  switch (index) {
    case 0: // Ship, don't demo
      return (
        <svg {...common}>
          <path d="M36 70H224" strokeOpacity="0.4" />
          <Node x={56} y={70} w={58} label="Scope" i={0} />
          <Node x={130} y={70} w={58} label="Build" i={1} />
          <circle className="cap-pulse" cx="206" cy="70" r="20" fill="currentColor" stroke="none" />
          <path d="M198 70l5 5 10-10" stroke="var(--card-bg)" strokeWidth="2.4" />
        </svg>
      );
    case 1: // Rigor over hype (eval distribution + threshold)
      return (
        <svg {...common}>
          <path d="M24 112H236" strokeOpacity="0.3" />
          <path className="cap-draw" d="M32 112 C68 110 86 30 130 30 C174 30 192 110 228 112" strokeWidth="2.2" />
          <path className="cap-flow" d="M130 22V112" strokeDasharray="4 4" strokeOpacity="0.6" />
          <circle className="cap-pulse" cx="130" cy="30" r="5" fill="currentColor" stroke="none" />
          <text x="142" y="36" fontSize="10" fontWeight="600" fill="currentColor" stroke="none">99.97%</text>
        </svg>
      );
    case 2: // Transparent always (weekly milestones)
      return (
        <svg {...common}>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} {...seq(i)}>
              <rect x={24 + i * 54} y={36} width={44} height={68} rx={8} fill="currentColor" fillOpacity={i === 3 ? 1 : 0.12} strokeOpacity="0.5" />
              <text x={46 + i * 54} y={74} textAnchor="middle" fontSize="10" fontWeight="600" fill={i === 3 ? "var(--card-bg)" : "currentColor"} stroke="none">{`W${i + 1}`}</text>
            </g>
          ))}
        </svg>
      );
    case 3: // Senior, end to end (direct connection, zero middle layers)
      return (
        <svg {...common}>
          <Node x={58} y={70} w={68} label="You" i={0} />
          <path className="cap-flow" d="M92 70H168" strokeWidth="2.2" strokeDasharray="5 5" />
          <rect className="cap-pulse" x="168" y="48" width="68" height="44" rx="12" fill="currentColor" stroke="none" />
          <text x="202" y="74" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--card-bg)" stroke="none">Senior</text>
        </svg>
      );
    case 4: // Yours to own (100% IP handover)
      return (
        <svg {...common}>
          <rect x="34" y="24" width="192" height="92" rx="12" fill="currentColor" fillOpacity="0.12" strokeOpacity="0.5" />
          <path d="M56 54h64M56 72h92M56 90h48" strokeOpacity="0.6" />
          <circle className="cap-pulse" cx="192" cy="70" r="20" fill="currentColor" stroke="none" />
          <text x="192" y="74" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--card-bg)" stroke="none">100%</text>
        </svg>
      );
    default: // We stay if you want (30d support loop)
      return (
        <svg {...common}>
          <path className="cap-flow" d="M68 46 H192 A24 24 0 0 1 192 94 H68 A24 24 0 0 1 68 46 Z" strokeDasharray="5 5" strokeOpacity="0.6" />
          <Node x={82} y={70} w={64} label="30 days" i={0} />
          <Node x={178} y={70} w={64} label="Retained" i={1} />
        </svg>
      );
  }
}

export function FaqDiagram({ index, height = 84, center = false }: { index: number; height?: number; center?: boolean }) {
  switch (index) {
    case 0: // Engagements
      return <PrincipleDiagram index={0} height={height} center={center} />;
    case 1: // Technical
      return <CapabilityDiagram index={0} height={height} center={center} />;
    case 2: // Commercial
      return <PrincipleDiagram index={2} height={height} center={center} />;
    default: // Governance
      return <PrincipleDiagram index={4} height={height} center={center} />;
  }
}
