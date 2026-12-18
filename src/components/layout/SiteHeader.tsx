"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/types";
import { cn } from "@/lib/cn";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitch } from "./LanguageSwitch";

type SiteHeaderProps = { nav: Dictionary["nav"]; siteName: string };

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const MENU_ID = "mobile-menu";

export function SiteHeader({ nav, siteName }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Escape, focus trap and scroll lock while the mobile menu is open.
  useEffect(() => {
    if (!open) return;

    const menu = menuRef.current;
    menu?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
        return;
      }
      if (event.key !== "Tab" || !menu || !toggleRef.current) return;

      const focusables = [toggleRef.current, ...menu.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      } else if (!focusables.includes(active as HTMLElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open, close]);

  return (
    <>
      <header className="sticky top-0 z-50 h-16 border-b border-border bg-[rgba(10,11,13,0.8)] backdrop-blur-[16px] lg:h-[72px]">
        <Container className="flex h-full items-center justify-between gap-3">
          <Link
            href="/"
            aria-label={nav.homeLabel}
            className="-mx-1 flex min-h-11 items-center rounded-lg px-1"
            onClick={() => setOpen(false)}
          >
            <Logo name={siteName} />
          </Link>

          <nav aria-label={nav.primaryLabel} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={buttonClasses({ variant: "ghost" })}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 lg:gap-4">
            <LanguageSwitch language={nav.language} className="hidden lg:flex" />
            <ButtonLink href="#wycena" size="sm" onClick={() => setOpen(false)}>
              {nav.cta}
            </ButtonLink>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls={MENU_ID}
              aria-label={open ? nav.menuClose : nav.menuOpen}
              onClick={() => setOpen((value) => !value)}
              className="-mr-2 flex size-11 items-center justify-center rounded-full text-text-primary transition-colors duration-150 hover:bg-white/5 lg:hidden"
            >
              {open ? (
                <X size={22} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>
      </header>

      {/* Rendered outside <header>: backdrop-filter would make the header the containing block of this fixed layer. */}
      <div
        id={MENU_ID}
        ref={menuRef}
        inert={!open}
        aria-label={nav.mobileMenuLabel}
        role="dialog"
        aria-modal={open ? "true" : undefined}
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-bg transition-[opacity,transform] duration-200 ease-[var(--ease-out)] lg:hidden",
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        <Container className="flex min-h-full flex-col py-6">
          <nav aria-label={nav.primaryLabel}>
            <ul className="flex flex-col">
              {nav.links.map((link) => (
                <li key={link.href} className="border-b border-border">
                  <a
                    href={link.href}
                    onClick={() => close(false)}
                    className="flex min-h-14 items-center text-xl font-semibold tracking-[-0.012em] text-text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {/* The header CTA stays visible above the menu, so no second primary button here (BRAND.md 2). */}
          <LanguageSwitch language={nav.language} className="mt-6" />
        </Container>
      </div>
    </>
  );
}
