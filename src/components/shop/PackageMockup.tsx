import type { ShopMockup } from "@/content/types";
import { cn } from "@/lib/cn";

const ACCENT = "#A855F7";
const MAGENTA = "#C026D3";
const LINE = "#26262F";
const BLOCK = "#1A1A24";
const MUTED = "#3A3A46";

type PackageMockupProps = { variant: ShopMockup; label: string; className?: string };

/**
 * Static SVG "package" mockup for /sklep (DESIGN-SCHEMA.md 3): two offset back sheets and a front card
 * with abstract content per product type. No raster images, no animation.
 */
export function PackageMockup({ variant, label, className }: PackageMockupProps) {
  const gradientId = `pkg-${variant}`;
  return (
    <svg viewBox="0 0 440 320" width="440" height="320" role="img" aria-label={label} className={cn("block h-auto w-full", className)}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={ACCENT} />
          <stop offset="1" stopColor={MAGENTA} />
        </linearGradient>
      </defs>
      {/* Back sheets */}
      <rect x="92" y="18" width="280" height="270" rx="18" fill="#0F0F16" stroke={LINE} transform="rotate(6 232 153)" />
      <rect x="80" y="22" width="280" height="270" rx="18" fill="#111119" stroke={LINE} transform="rotate(-4 220 157)" />
      {/* Front card */}
      <rect x="68" y="30" width="300" height="270" rx="18" fill="#0D0D12" stroke="#2E2E3A" strokeWidth="1.5" />
      <rect x="68" y="30" width="300" height="56" rx="18" fill={`url(#${gradientId})`} />
      <rect x="68" y="66" width="300" height="20" fill={`url(#${gradientId})`} />
      <rect x="88" y="48" width="120" height="10" rx="5" fill="#FFFFFF" opacity="0.92" />
      <rect x="88" y="64" width="70" height="7" rx="3.5" fill="#FFFFFF" opacity="0.55" />
      <circle cx="338" cy="58" r="14" fill="#FFFFFF" opacity="0.18" />
      {variant === "workshop" ? <Workshop /> : variant === "course" ? <Course /> : <Kit />}
    </svg>
  );
}

function Workshop() {
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="88" y={104 + i * 30} width="40" height="18" rx="6" fill={i === 1 ? "#1E1030" : BLOCK} stroke={i === 1 ? ACCENT : LINE} />
          <rect x="140" y={110 + i * 30} width={i === 1 ? 110 : 84 + i * 8} height="7" rx="3.5" fill={i === 1 ? ACCENT : MUTED} />
        </g>
      ))}
      <rect x="268" y="104" width="80" height="108" rx="10" fill={BLOCK} stroke={LINE} />
      <circle cx="290" cy="128" r="8" fill={MUTED} />
      <circle cx="326" cy="160" r="8" fill={ACCENT} />
      <circle cx="290" cy="190" r="8" fill={MUTED} />
      <path d="M296 132l24 22M320 166l-24 20" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" />
      <rect x="88" y="236" width="260" height="1" fill={LINE} />
      <rect x="88" y="252" width="120" height="28" rx="10" fill={ACCENT} />
      <rect x="220" y="258" width="80" height="8" rx="4" fill={MUTED} />
    </g>
  );
}

function Course() {
  return (
    <g>
      <rect x="88" y="104" width="150" height="100" rx="10" fill={BLOCK} stroke={LINE} />
      <circle cx="163" cy="154" r="18" fill="#1E1030" stroke={ACCENT} />
      <path d="M157 145v18l15-9z" fill={ACCENT} />
      <rect x="88" y="214" width="150" height="4" rx="2" fill={LINE} />
      <rect x="88" y="214" width="62" height="4" rx="2" fill={ACCENT} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx="260" cy={112 + i * 24} r="6" fill={i < 2 ? ACCENT : "none"} stroke={i < 2 ? ACCENT : MUTED} strokeWidth="1.5" />
          <rect x="274" y={109 + i * 24} width={i % 2 ? 56 : 72} height="6" rx="3" fill={MUTED} />
        </g>
      ))}
      <rect x="88" y="236" width="260" height="1" fill={LINE} />
      <rect x="88" y="252" width="120" height="28" rx="10" fill={ACCENT} />
      <rect x="220" y="258" width="80" height="8" rx="4" fill={MUTED} />
    </g>
  );
}

function Kit() {
  const nodes = [
    { x: 88, y: 112, active: false },
    { x: 178, y: 112, active: true },
    { x: 268, y: 112, active: false },
    { x: 133, y: 176, active: false },
    { x: 223, y: 176, active: true },
  ];
  return (
    <g>
      <path
        d="M128 126h50M218 126h50M198 140l-30 36M198 140l30 36M173 190h50"
        stroke={ACCENT}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      {nodes.map((node) => (
        <g key={`${node.x}-${node.y}`}>
          <rect
            x={node.x}
            y={node.y}
            width="80"
            height="28"
            rx="8"
            fill={node.active ? "#1E1030" : BLOCK}
            stroke={node.active ? ACCENT : LINE}
          />
          <circle cx={node.x + 14} cy={node.y + 14} r="5" fill={node.active ? ACCENT : MUTED} />
          <rect x={node.x + 26} y={node.y + 11} width="40" height="6" rx="3" fill={MUTED} />
        </g>
      ))}
      <rect x="88" y="236" width="260" height="1" fill={LINE} />
      <rect x="88" y="252" width="120" height="28" rx="10" fill={ACCENT} />
      <rect x="220" y="258" width="80" height="8" rx="4" fill={MUTED} />
    </g>
  );
}
