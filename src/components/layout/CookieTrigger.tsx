"use client";

import { Cookie, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { Dictionary } from "@/content/types";
import { cn } from "@/lib/cn";

const PANEL_ID = "cookie-panel";

/**
 * Fixed round purple button in the bottom-left corner (DESIGN-SCHEMA.md 2.2).
 * Opens a small, non-modal info panel. No consent state is stored yet: the site only uses essential cookies.
 */
export function CookieTrigger({ cookies }: { cookies: Dictionary["cookies"] }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="fixed bottom-5 left-5 z-40">
      <div
        id={PANEL_ID}
        role="dialog"
        aria-labelledby={titleId}
        inert={!open}
        className={cn(
          "glass absolute bottom-full left-0 mb-3 w-[min(320px,calc(100vw-40px))] origin-bottom-left rounded-2xl border border-white/[0.08] p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]",
          "transition-[opacity,transform] duration-200 ease-[var(--ease-out)]",
          open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-1 scale-[0.98] opacity-0",
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id={titleId} className="text-[15px] font-semibold text-text-primary">
            {cookies.title}
          </h2>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              buttonRef.current?.focus();
            }}
            aria-label={cookies.closeLabel}
            className="-mt-2 -mr-2 flex size-11 shrink-0 items-center justify-center rounded-[10px] text-text-muted transition-colors duration-150 hover:bg-white/[0.06] hover:text-text-primary"
          >
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
        <p className="text-sm leading-[22px] text-text-secondary">{cookies.text}</p>
        <p className="mt-2 text-xs leading-[18px] text-text-muted">{cookies.draftNote}</p>
        <Link
          href="/polityka-prywatnosci"
          onClick={() => setOpen(false)}
          className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-accent-hover underline-offset-4 hover:underline"
        >
          {cookies.privacyLabel}
        </Link>
      </div>

      <button
        ref={buttonRef}
        type="button"
        aria-label={cookies.triggerLabel}
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={() => setOpen((value) => !value)}
        className="flex size-12 items-center justify-center rounded-full bg-accent-gradient text-on-accent shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2),0_8px_24px_-6px_rgba(168,85,247,0.6)] transition-transform duration-150 ease-[var(--ease-out)] active:scale-95 [@media(hover:hover)]:hover:scale-105"
      >
        <Cookie size={22} strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}
