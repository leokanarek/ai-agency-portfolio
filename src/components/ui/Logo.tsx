/** Wordmark with a simple geometric mark. Decorative SVG; the accessible name comes from the parent link. */
export function Logo({ name }: { name: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
        <rect width="24" height="24" rx="7" className="fill-accent" />
        <path
          d="M7.5 17V7h1.6l5.3 7.2V7H16v10h-1.6L9.1 9.8V17H7.5Z"
          className="fill-on-accent"
        />
      </svg>
      <span className="text-[15px] font-semibold tracking-[-0.02em] text-text-primary">{name}</span>
    </span>
  );
}
