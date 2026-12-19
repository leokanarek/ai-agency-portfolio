import type { OfferPillarId } from "@/content/types";
import { cn } from "@/lib/cn";

const ACCENT = "#A855F7";
const LINE = "#26262F";
const BLOCK = "#1A1A24";
const MUTED = "#3A3A46";

/** Static SVG tablet mockup for /o-nas case cards (DESIGN-SCHEMA.md 3). Content is abstract UI, never a screenshot. */
export function TabletMockup({ pillar, label, className }: { pillar: OfferPillarId; label: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 480 340"
      width="480"
      height="340"
      role="img"
      aria-label={label}
      className={cn("block h-auto w-full", className)}
    >
      {/* Device frame */}
      <rect x="2" y="2" width="476" height="336" rx="26" fill="#0B0B10" stroke="#2E2E3A" strokeWidth="2" />
      <rect x="20" y="20" width="440" height="300" rx="12" fill="#0D0D12" stroke={LINE} />
      <circle cx="240" cy="11" r="3" fill="#2E2E3A" />
      {/* Top bar */}
      <rect x="20" y="20" width="440" height="30" rx="12" fill="#12121A" />
      <circle cx="38" cy="35" r="4" fill={MUTED} />
      <circle cx="52" cy="35" r="4" fill={MUTED} />
      <circle cx="66" cy="35" r="4" fill={MUTED} />
      <rect x="170" y="29" width="140" height="12" rx="6" fill={BLOCK} />
      {pillar === "web" ? <WebScreen /> : pillar === "mobile" ? <FieldScreen /> : <LeadsScreen />}
    </svg>
  );
}

function WebScreen() {
  return (
    <g>
      <rect x="32" y="62" width="88" height="246" rx="8" fill="#12121A" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="44" y={78 + i * 26} width={i === 1 ? 64 : 52} height="10" rx="5" fill={i === 1 ? ACCENT : MUTED} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="134" y={64 + i * 36} width="196" height="28" rx="6" fill={BLOCK} />
          <rect x="144" y={74 + i * 36} width="90" height="8" rx="4" fill={MUTED} />
          <rect x="296" y={72 + i * 36} width="24" height="12" rx="6" fill={i === 0 ? ACCENT : LINE} />
        </g>
      ))}
      <rect x="342" y="62" width="106" height="246" rx="8" fill="#12121A" stroke={LINE} />
      <rect x="354" y="76" width="60" height="8" rx="4" fill={MUTED} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="354" y={98 + i * 22} width="82" height="12" rx="4" fill={BLOCK} />
      ))}
      <rect x="354" y="268" width="82" height="26" rx="8" fill={ACCENT} />
    </g>
  );
}

function FieldScreen() {
  return (
    <g>
      <rect x="32" y="62" width="200" height="10" rx="5" fill={MUTED} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="32" y={84 + i * 40} width="200" height="30" rx="6" fill={BLOCK} stroke={LINE} />
          <rect x="42" y={95 + i * 40} width={70 + i * 20} height="8" rx="4" fill={MUTED} />
        </g>
      ))}
      <rect x="32" y="210" width="200" height="98" rx="8" fill={BLOCK} stroke={LINE} />
      <path d="M48 280c20-30 36 18 56-6s28-26 46 4 30-10 40-8" fill="none" stroke={ACCENT} strokeWidth="3" strokeLinecap="round" />
      <rect x="48" y="292" width="120" height="2" fill={MUTED} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={248 + (i % 2) * 104}
          y={62 + Math.floor(i / 2) * 74}
          width="96"
          height="66"
          rx="8"
          fill={i === 0 ? "#1E1030" : BLOCK}
          stroke={i === 0 ? ACCENT : LINE}
        />
      ))}
      <rect x="248" y="286" width="200" height="22" rx="8" fill={ACCENT} />
    </g>
  );
}

function LeadsScreen() {
  const scores = [92, 74, 41, 18];
  return (
    <g>
      <rect x="32" y="62" width="150" height="10" rx="5" fill={MUTED} />
      {scores.map((score, i) => (
        <g key={score}>
          <rect x="32" y={84 + i * 44} width="252" height="36" rx="8" fill={i === 0 ? "#1E1030" : BLOCK} stroke={i === 0 ? ACCENT : LINE} />
          <circle cx="52" cy={102 + i * 44} r="9" fill={MUTED} />
          <rect x="70" y={95 + i * 44} width="110" height="7" rx="3.5" fill={MUTED} />
          <rect x="70" y={107 + i * 44} width="70" height="5" rx="2.5" fill={LINE} />
          <rect x="220" y={94 + i * 44} width="52" height="16" rx="8" fill={score > 50 ? ACCENT : LINE} opacity={score > 50 ? 1 : 0.9} />
        </g>
      ))}
      <rect x="298" y="62" width="150" height="246" rx="8" fill="#12121A" stroke={LINE} />
      <rect x="310" y="76" width="90" height="8" rx="4" fill={ACCENT} />
      <rect x="310" y="96" width="126" height="40" rx="10" fill={BLOCK} />
      <rect x="310" y="144" width="126" height="56" rx="10" fill="#1E1030" />
      <rect x="310" y="208" width="104" height="30" rx="10" fill={BLOCK} />
      <rect x="310" y="270" width="126" height="26" rx="8" fill={ACCENT} />
    </g>
  );
}
