"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const PENDING_SELECTOR = "[data-reveal]:not([data-revealed])";

/**
 * Enables one-time scroll reveal for [data-reveal] elements (opacity + translateY only).
 * Content stays visible without JS and with prefers-reduced-motion.
 *
 * It lives in the root layout, which persists across client-side navigation, so it:
 * - re-scans on every pathname change, and
 * - watches the DOM for [data-reveal] elements mounted later (streamed segments, Suspense),
 *   because on navigation the new page can commit after this effect has already run.
 * Without both, sections of the newly opened page would stay hidden by `.reveal-ready`.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const observed = new WeakSet<Element>();

    const intersection = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealed = "";
          intersection.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    const scan = () => {
      for (const element of document.querySelectorAll<HTMLElement>(PENDING_SELECTOR)) {
        if (observed.has(element)) continue;
        // Elements not below the fold when found are shown at once, so visible content never flickers.
        if (element.getBoundingClientRect().top <= window.innerHeight) {
          element.dataset.revealed = "";
          continue;
        }
        observed.add(element);
        intersection.observe(element);
      }
    };

    scan();
    root.classList.add("reveal-ready");

    // MutationObserver callbacks run as microtasks, i.e. before the next paint.
    const mutations = new MutationObserver((records) => {
      if (records.some((record) => record.addedNodes.length > 0)) scan();
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      intersection.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, [pathname]);

  return null;
}
