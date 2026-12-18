import type { Dictionary } from "@/content/types";

type HeroPosterProps = { poster: Dictionary["hero"]["poster"] };

const mono = { fontFamily: "var(--font-geist-mono), ui-monospace, monospace" } as const;

/**
 * Poster-First hero graphic: static inline SVG (no canvas, video or WebGL), a few KB.
 * Fixed viewBox + aspect-ratio wrapper keeps CLS at 0.
 */
export function HeroPoster({ poster }: HeroPosterProps) {
  return (
    <div className="relative aspect-[560/440] w-full overflow-hidden rounded-[20px] border border-border bg-surface bg-highlight">
      <svg viewBox="0 0 560 440" role="img" aria-label={poster.ariaLabel} className="block size-full">
        {/* Connectors */}
        <g fill="none" strokeWidth="1.5" strokeDasharray="4 6" className="stroke-border-strong">
          <path d="M326 120 H356" />
          <path d="M190 208 V248" />
          <path d="M356 300 H372 V300" />
        </g>
        <g className="fill-accent">
          <circle cx="341" cy="120" r="3" />
          <circle cx="190" cy="228" r="3" />
          <circle cx="364" cy="300" r="3" />
        </g>

        {/* Web window */}
        <g>
          <rect x="24" y="24" width="302" height="184" rx="14" className="fill-surface-2 stroke-border-strong" />
          <circle cx="42" cy="42" r="4" className="fill-surface-3" />
          <circle cx="56" cy="42" r="4" className="fill-surface-3" />
          <circle cx="70" cy="42" r="4" className="fill-surface-3" />
          <rect x="90" y="33" width="150" height="18" rx="9" className="fill-surface-3" />
          <text x="102" y="46" fontSize="10" style={mono} className="fill-text-muted">
            {poster.url}
          </text>
          <text x="40" y="82" fontSize="10" letterSpacing="0.8" style={mono} className="fill-text-muted">
            {poster.webLabel}
          </text>
          <rect x="40" y="94" width="150" height="10" rx="5" className="fill-text-secondary" opacity="0.9" />
          <rect x="40" y="112" width="118" height="10" rx="5" className="fill-text-secondary" opacity="0.5" />
          <rect x="40" y="140" width="100" height="28" rx="14" className="fill-accent" />
          <text x="90" y="158" fontSize="10.5" fontWeight="600" textAnchor="middle" className="fill-on-accent">
            {poster.webCta}
          </text>
          {/* Conversion bars */}
          <g className="fill-surface-3">
            <rect x="222" y="138" width="14" height="30" rx="3" />
            <rect x="242" y="128" width="14" height="40" rx="3" />
            <rect x="262" y="116" width="14" height="52" rx="3" />
          </g>
          <rect x="282" y="96" width="14" height="72" rx="3" className="fill-accent" />
          <text x="296" y="186" fontSize="9.5" textAnchor="end" style={mono} className="fill-text-muted">
            {poster.conversionLabel}
          </text>
        </g>

        {/* Phone */}
        <g>
          <rect x="372" y="40" width="164" height="300" rx="26" className="fill-surface-2 stroke-border-strong" />
          <rect x="430" y="52" width="48" height="8" rx="4" className="fill-surface-3" />
          <text x="390" y="88" fontSize="10" letterSpacing="0.8" style={mono} className="fill-text-muted">
            {poster.mobileLabel}
          </text>
          {poster.mobileRows.map((row, index) => (
            <g key={row} transform={`translate(388 ${102 + index * 46})`}>
              <rect width="132" height="36" rx="10" className="fill-surface-3" />
              <circle cx="18" cy="18" r="8" className="fill-accent-tint" />
              <path d="M14 18.2l2.6 2.6 5-5" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="stroke-accent" />
              <text x="34" y="22" fontSize="10.5" className="fill-text-secondary">
                {row}
              </text>
            </g>
          ))}
          <rect x="388" y="252" width="132" height="70" rx="10" className="fill-surface-3" opacity="0.6" />
        </g>

        {/* AI agent log */}
        <g>
          <rect x="24" y="248" width="332" height="168" rx="14" className="fill-surface-2 stroke-border-strong" />
          <rect x="40" y="264" width="74" height="20" rx="10" className="fill-accent-tint" />
          <text x="77" y="278" fontSize="9.5" letterSpacing="0.8" textAnchor="middle" style={mono} className="fill-accent">
            {poster.aiLabel}
          </text>
          {poster.aiRows.map((row, index) => (
            <g key={row} transform={`translate(40 ${302 + index * 34})`}>
              <path d="M0 6.5l3.5 3.5 7-7" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="stroke-accent" />
              <text x="20" y="11" fontSize="11" style={mono} className="fill-text-secondary">
                {row}
              </text>
            </g>
          ))}
        </g>

        {/* Hub label */}
        <g>
          <rect x="372" y="364" width="164" height="52" rx="14" className="fill-surface-3 stroke-border" />
          <text x="454" y="395" fontSize="12" fontWeight="600" textAnchor="middle" className="fill-text-primary">
            {poster.hubLabel}
          </text>
        </g>
        <path d="M356 390 H372" fill="none" strokeWidth="1.5" strokeDasharray="4 6" className="stroke-border-strong" />
        <path d="M454 340 V364" fill="none" strokeWidth="1.5" strokeDasharray="4 6" className="stroke-border-strong" />
      </svg>
    </div>
  );
}
