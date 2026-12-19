import type { ReactElement, ReactNode } from "react";
import type { OfferPillarId } from "@/content/types";

/**
 * Minimal inline SVG illustrations for the offer cards (purple / white / black).
 * Fixed viewBox + width/height attributes: no layout shift, no network request.
 */

const W = 280;
const H = 180;

type IllustrationProps = { label: string; className?: string };

function Frame({ label, className, children }: IllustrationProps & { children: ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      role="img"
      aria-label={label}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

function AccentGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#9333EA" />
      <stop offset="1" stopColor="#C026D3" />
    </linearGradient>
  );
}

function WebIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <defs>
        <AccentGradient id="ill-web-accent" />
      </defs>
      {/* Browser window */}
      <rect x="30.5" y="18.5" width="219" height="143" rx="12" fill="#0D0D12" stroke="rgba(255,255,255,0.16)" />
      <path d="M31 42h218" stroke="rgba(255,255,255,0.1)" />
      <circle cx="46" cy="30.5" r="3.5" fill="rgba(255,255,255,0.22)" />
      <circle cx="58" cy="30.5" r="3.5" fill="rgba(255,255,255,0.22)" />
      <circle cx="70" cy="30.5" r="3.5" fill="#A855F7" />
      <rect x="96" y="25" width="104" height="11" rx="5.5" fill="rgba(255,255,255,0.06)" />
      {/* Hero copy */}
      <rect x="46" y="58" width="96" height="9" rx="4.5" fill="#FFFFFF" />
      <rect x="46" y="73" width="74" height="9" rx="4.5" fill="rgba(255,255,255,0.75)" />
      <rect x="46" y="91" width="88" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
      <rect x="46" y="101" width="70" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
      <rect x="46" y="118" width="54" height="18" rx="6" fill="url(#ill-web-accent)" />
      <rect x="106" y="118" width="38" height="18" rx="6" stroke="rgba(255,255,255,0.22)" />
      {/* Conversion chart */}
      <rect x="160.5" y="56.5" width="74" height="80" rx="9" fill="#12121A" stroke="rgba(168,85,247,0.35)" />
      <rect x="172" y="112" width="9" height="14" rx="2" fill="rgba(255,255,255,0.2)" />
      <rect x="186" y="102" width="9" height="24" rx="2" fill="rgba(255,255,255,0.3)" />
      <rect x="200" y="88" width="9" height="38" rx="2" fill="rgba(168,85,247,0.6)" />
      <rect x="214" y="70" width="9" height="56" rx="2" fill="url(#ill-web-accent)" />
      <path d="M172 98l14-8 14 -10 18-14" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 4" />
      {/* Cursor */}
      <path d="M92 128l12 30 4-12 12-4-28-14z" fill="#FFFFFF" stroke="#050508" strokeWidth="1.5" strokeLinejoin="round" />
    </Frame>
  );
}

function MobileIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <defs>
        <AccentGradient id="ill-mobile-accent" />
      </defs>
      {/* Back phone (tilted) */}
      <g transform="rotate(-10 112 96)">
        <rect x="76.5" y="22.5" width="72" height="140" rx="14" fill="#0D0D12" stroke="rgba(255,255,255,0.1)" />
        <rect x="88" y="44" width="49" height="6" rx="3" fill="rgba(255,255,255,0.14)" />
        <rect x="88" y="58" width="36" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
      </g>
      {/* Front phone */}
      <rect x="118.5" y="14.5" width="84" height="156" rx="16" fill="#12121A" stroke="rgba(255,255,255,0.22)" />
      <rect x="146" y="21" width="29" height="6" rx="3" fill="#050508" />
      <rect x="130" y="38" width="44" height="7" rx="3.5" fill="#FFFFFF" />
      <rect x="130" y="50" width="30" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" />
      {/* Task rows */}
      {[66, 90, 114].map((y, index) => (
        <g key={y}>
          <rect x="130.5" y={y + 0.5} width="60" height="18" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
          <circle cx="140" cy={y + 9.5} r="4.5" fill={index < 2 ? "url(#ill-mobile-accent)" : "none"} stroke={index < 2 ? "none" : "rgba(255,255,255,0.3)"} />
          {index < 2 ? <path d={`M138 ${y + 9.5}l1.6 1.6 2.8-3`} stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /> : null}
          <rect x="150" y={y + 7} width={index === 1 ? 26 : 32} height="5" rx="2.5" fill="rgba(255,255,255,0.35)" />
        </g>
      ))}
      <rect x="130" y="146" width="60" height="14" rx="7" fill="url(#ill-mobile-accent)" />
      {/* Notification bubble */}
      <rect x="182.5" y="40.5" width="76" height="34" rx="10" fill="#0D0D12" stroke="rgba(168,85,247,0.55)" />
      <rect x="191" y="49" width="16" height="16" rx="5" fill="url(#ill-mobile-accent)" />
      <rect x="213" y="51" width="36" height="5" rx="2.5" fill="#FFFFFF" />
      <rect x="213" y="60" width="26" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
      {/* Offline / sync marker */}
      <circle cx="58" cy="128" r="16.5" fill="#0D0D12" stroke="rgba(255,255,255,0.16)" />
      <path d="M51 128a7 7 0 0 1 12-5m2 5a7 7 0 0 1-12 5" stroke="#A855F7" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M63 119v4h-4M53 137v-4h4" stroke="#A855F7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </Frame>
  );
}

function AiIllustration(props: IllustrationProps) {
  const nodes = [
    { x: 22, y: 28, w: 70 },
    { x: 22, y: 126, w: 70 },
    { x: 188, y: 28, w: 70 },
    { x: 188, y: 126, w: 70 },
  ];
  return (
    <Frame {...props}>
      <defs>
        <AccentGradient id="ill-ai-accent" />
        <radialGradient id="ill-ai-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="rgba(168,85,247,0.45)" />
          <stop offset="1" stopColor="rgba(168,85,247,0)" />
        </radialGradient>
      </defs>
      {/* Connectors */}
      <path
        d="M92 41c30 0 24 49 48 49M92 139c30 0 24-49 48-49M188 41c-30 0-24 49-48 49M188 139c-30 0-24-49-48-49"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.4"
        strokeDasharray="3 4"
      />
      {/* Integration nodes: form, CRM, mail, calendar */}
      {nodes.map((node, index) => (
        <g key={index}>
          <rect x={node.x + 0.5} y={node.y + 0.5} width={node.w} height="26" rx="8" fill="#0D0D12" stroke="rgba(255,255,255,0.16)" />
          <rect x={node.x + 8} y={node.y + 7} width="12" height="12" rx="3.5" fill={index === 0 ? "url(#ill-ai-accent)" : "rgba(255,255,255,0.18)"} />
          <rect x={node.x + 26} y={node.y + 8} width="34" height="4.5" rx="2.25" fill="rgba(255,255,255,0.7)" />
          <rect x={node.x + 26} y={node.y + 15.5} width="22" height="3.5" rx="1.75" fill="rgba(255,255,255,0.25)" />
        </g>
      ))}
      {/* Agent node */}
      <circle cx="140" cy="90" r="46" fill="url(#ill-ai-glow)" />
      <rect x="114.5" y="64.5" width="51" height="51" rx="15" fill="#12121A" stroke="rgba(168,85,247,0.7)" />
      <rect x="123" y="73" width="34" height="34" rx="10" fill="url(#ill-ai-accent)" />
      <rect x="130" y="83" width="20" height="14" rx="5" fill="#050508" />
      <circle cx="135.5" cy="90" r="2" fill="#FFFFFF" />
      <circle cx="144.5" cy="90" r="2" fill="#FFFFFF" />
      <path d="M140 73v-5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="140" cy="66" r="2" fill="#FFFFFF" />
      {/* Status chip */}
      <rect x="104.5" y="146.5" width="71" height="20" rx="10" fill="#0D0D12" stroke="rgba(168,85,247,0.45)" />
      <path d="M114 156.5l2.4 2.4 4.4-4.8" stroke="#C084FC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="126" y="154" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.55)" />
    </Frame>
  );
}

const ILLUSTRATIONS: Record<OfferPillarId, (props: IllustrationProps) => ReactElement> = {
  web: WebIllustration,
  mobile: MobileIllustration,
  ai: AiIllustration,
};

export function OfferIllustration({ id, ...props }: IllustrationProps & { id: OfferPillarId }) {
  const Illustration = ILLUSTRATIONS[id];
  return <Illustration {...props} />;
}
