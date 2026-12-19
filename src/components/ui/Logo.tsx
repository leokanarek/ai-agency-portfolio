import { useId } from "react";

/** Wordmark with a simple geometric mark. Decorative SVG; the accessible name comes from the parent link. */
export function Logo({ name }: { name: string }) {
  const gradientId = `logo-gradient-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <span className="flex items-center gap-2.5">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--accent-strong)" />
            <stop offset="1" stopColor="var(--accent-magenta)" />
          </linearGradient>
        </defs>
        <rect width="24" height="24" rx="7" fill={`url(#${gradientId})`} />
        <path
          d="M7.5 17V7h1.6l5.3 7.2V7H16v10h-1.6L9.1 9.8V17H7.5Z"
          className="fill-on-accent"
        />
      </svg>
      <span className="text-[15px] font-semibold tracking-[-0.02em] text-text-primary">{name}</span>
    </span>
  );
}
