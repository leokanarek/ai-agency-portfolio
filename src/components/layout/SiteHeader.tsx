"use client";

import { ChevronDown, Equal, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { Dictionary } from "@/content/types";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { TypingLabel } from "@/components/ui/TypingLabel";
import { LanguageSwitch } from "./LanguageSwitch";
import { OfferList } from "./MegaMenu";

type SiteHeaderProps = { nav: Dictionary["nav"]; siteName: string };

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const SHEET_ID = "site-menu";
const MEGA_ID = "offer-mega-menu";
const COMPACT_AFTER = 120;
const HOVER_CLOSE_DELAY = 160;

const fade = "transition-[opacity,transform] duration-200 ease-[var(--ease-out)]";
const navLinkClass =
  "inline-flex h-10 items-center gap-1 rounded-[10px] px-3 text-sm font-medium text-text-secondary transition-colors duration-150 hover:bg-white/[0.06] hover:text-text-primary";

/** Glass background as a sibling layer: a backdrop-filter on an ancestor would stop the mega-menu from blurring the page. */
function GlassLayer() {
  return (
    <span
      aria-hidden="true"
      className="glass pointer-events-none absolute inset-0 -z-10 rounded-2xl border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
    />
  );
}

function HomeLink({ nav, siteName, onClick }: { nav: Dictionary["nav"]; siteName: string; onClick?: () => void }) {
  return (
    <Link href="/" aria-label={nav.homeLabel} onClick={onClick} className="flex min-h-11 shrink-0 items-center rounded-lg px-1">
      <Logo name={siteName} />
    </Link>
  );
}

function HeaderCta({ nav, onClick, className }: { nav: Dictionary["nav"]; onClick?: () => void; className?: string }) {
  return (
    <ButtonLink href={nav.ctaHref} size="sm" onClick={onClick} className={cn("h-10 rounded-[10px] px-4 [--cta-radius:10px]", className)}>
      <TypingLabel text={nav.cta} />
    </ButtonLink>
  );
}

/**
 * Floating adaptive navbar (DESIGN-SCHEMA.md 2.1).
 * Desktop at the top: wide glass pill with links and the "Oferta" mega-menu.
 * After 120px of scroll (and always below lg): compact pill with logo, CTA and the "=" menu button.
 * Both bars are always mounted and cross-fade with opacity/transform only, so the header height never changes.
 */
export function SiteHeader({ nav, siteName }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const megaRef = useRef<HTMLLIElement>(null);
  const megaButtonRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const sheetRef = useRef<HTMLDivElement>(null);
  const sheetToggleRef = useRef<HTMLButtonElement>(null);

  const compact = scrolled || !isDesktop;
  // Derived instead of reset in effects: each overlay only exists while its bar is shown.
  const megaVisible = megaOpen && !compact;
  const sheetVisible = sheetOpen && compact;

  // Scroll threshold (rAF-throttled, passive) and breakpoint tracking.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const next = window.scrollY > COMPACT_AFTER;
      setScrolled(next);
      // The mega-menu belongs to the full bar; do not let it reappear open after scrolling back up.
      if (next) setMegaOpen(false);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = () => setIsDesktop(desktop.matches);

    // Initial sync on the next frame (keeps setState out of the effect body).
    const initial = window.requestAnimationFrame(() => {
      update();
      onBreakpoint();
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(initial);
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, []);

  // Mega-menu: Escape returns focus to the trigger, pointer down outside closes it.
  useEffect(() => {
    if (!megaVisible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMegaOpen(false);
      megaButtonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!megaRef.current?.contains(event.target as Node)) setMegaOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [megaVisible]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const openMegaOnHover = (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    setMegaOpen(true);
  };
  const closeMegaOnLeave = (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setMegaOpen(false), HOVER_CLOSE_DELAY);
  };

  const closeSheet = useCallback((restoreFocus: boolean) => {
    setSheetOpen(false);
    if (restoreFocus) sheetToggleRef.current?.focus();
  }, []);

  // Menu sheet: focus trap, Escape and scroll lock while open.
  useEffect(() => {
    if (!sheetVisible) return;
    const sheet = sheetRef.current;
    sheet?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSheet(true);
        return;
      }
      if (event.key !== "Tab" || !sheet || !sheetToggleRef.current) return;

      const focusables = [sheetToggleRef.current, ...sheet.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      } else if (!active || !focusables.includes(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [sheetVisible, closeSheet]);

  // Visibility is driven by CSS breakpoints + `scrolled`, so the first paint is right before hydration;
  // `inert` (which needs the breakpoint in JS) only removes the hidden bar from the tab order.
  const fullBar = (
    <div
      inert={compact}
      className={cn(
        "absolute inset-0 hidden lg:block",
        fade,
        scrolled ? "pointer-events-none -translate-y-2 opacity-0" : "translate-y-0 opacity-100",
      )}
    >
      <div className="relative isolate flex h-full items-center justify-between gap-4 rounded-2xl px-4">
        <GlassLayer />
        <HomeLink nav={nav} siteName={siteName} />

        <nav aria-label={nav.primaryLabel}>
          <ul className="flex items-center gap-1">
            <li ref={megaRef} className="relative" onPointerEnter={openMegaOnHover} onPointerLeave={closeMegaOnLeave}>
              <button
                ref={megaButtonRef}
                type="button"
                aria-expanded={megaVisible}
                aria-controls={MEGA_ID}
                onClick={() => setMegaOpen(!megaVisible)}
                className={cn(navLinkClass, megaVisible && "bg-white/[0.06] text-text-primary")}
              >
                {nav.offer.label}
                <ChevronDown
                  size={15}
                  strokeWidth={2}
                  aria-hidden="true"
                  className={cn("transition-transform duration-200", megaVisible && "rotate-180")}
                />
              </button>

              {/* Positioning wrapper (static) + animated panel (opacity/transform). pt-3 bridges the hover gap. */}
              <div className="absolute top-full left-1/2 w-[680px] -translate-x-1/2 pt-3">
                <div
                  id={MEGA_ID}
                  inert={!megaVisible}
                  onBlur={(event) => {
                    if (!megaRef.current?.contains(event.relatedTarget as Node | null)) setMegaOpen(false);
                  }}
                  className={cn(
                    "glass rounded-2xl border border-white/[0.08] p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.05)]",
                    fade,
                    megaVisible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0",
                  )}
                >
                  <OfferList offer={nav.offer} onNavigate={() => setMegaOpen(false)} />
                </div>
              </div>
            </li>
            {nav.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} prefetch={link.planned ? false : undefined} className={navLinkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <HeaderCta nav={nav} />
      </div>
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-50 h-[76px] px-3 pt-3 lg:h-[92px] lg:px-6 lg:pt-4">
        <div className="relative mx-auto h-16 max-w-[1200px] lg:h-[68px]">
          {fullBar}

          {/* Compact pill: always on mobile, on desktop only after scrolling. */}
          <div
            inert={!compact}
            className={cn(
              "pointer-events-none absolute inset-0 flex justify-center",
              fade,
              !scrolled && "lg:-translate-y-2 lg:opacity-0",
            )}
          >
            <div
              className={cn(
                "pointer-events-auto relative isolate flex h-full w-full items-center justify-between gap-2 rounded-2xl pr-2 pl-3 lg:max-w-[460px]",
                !scrolled && "lg:pointer-events-none",
              )}
            >
              <GlassLayer />
              <HomeLink nav={nav} siteName={siteName} onClick={() => closeSheet(false)} />
              <div className="flex items-center gap-1.5">
                <HeaderCta nav={nav} onClick={() => closeSheet(false)} />
                <button
                  ref={sheetToggleRef}
                  type="button"
                  aria-expanded={sheetVisible}
                  aria-controls={SHEET_ID}
                  aria-label={sheetVisible ? nav.menuClose : nav.menuOpen}
                  onClick={() => setSheetOpen(!sheetVisible)}
                  className="flex size-11 items-center justify-center rounded-[10px] text-text-primary transition-colors duration-150 hover:bg-white/[0.06]"
                >
                  {sheetVisible ? (
                    <X size={22} strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Equal size={22} strokeWidth={1.75} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Rendered outside <header> so it is positioned against the viewport. */}
      <div
        aria-hidden="true"
        onClick={() => closeSheet(false)}
        className={cn(
          "fixed inset-0 z-40 bg-black/60",
          fade,
          sheetVisible ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <div
        id={SHEET_ID}
        ref={sheetRef}
        inert={!sheetVisible}
        role="dialog"
        aria-modal={sheetVisible ? "true" : undefined}
        aria-label={nav.mobileMenuLabel}
        className={cn(
          "glass fixed inset-x-3 top-[80px] z-50 mx-auto max-h-[calc(100dvh-92px)] max-w-[560px] overflow-y-auto rounded-2xl border border-white/[0.08] p-3 lg:top-[96px] lg:max-h-[calc(100dvh-108px)]",
          fade,
          sheetVisible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        <OfferList offer={nav.offer} onNavigate={() => closeSheet(false)} />
        <nav aria-label={nav.primaryLabel} className="mt-2 border-t border-white/[0.08] pt-2">
          <ul>
            {nav.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  prefetch={link.planned ? false : undefined}
                  onClick={() => closeSheet(false)}
                  className="flex min-h-12 items-center rounded-xl px-3 text-base font-semibold text-text-primary transition-colors duration-150 hover:bg-white/[0.04]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSwitch language={nav.language} className="mt-2 border-t border-white/[0.08] px-3 pt-2" />
      </div>
    </>
  );
}
