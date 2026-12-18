"use client";

import { useEffect } from "react";

/**
 * Enables one-time scroll reveal for [data-reveal] elements (opacity + translateY only).
 * Content stays visible without JS and with prefers-reduced-motion.
 */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"));

    // Elements already in view at mount are left as they are, so above-the-fold content never flickers.
    const below = elements.filter((element) => element.getBoundingClientRect().top > window.innerHeight);
    for (const element of elements) {
      if (!below.includes(element)) element.dataset.revealed = "";
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealed = "";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    root.classList.add("reveal-ready");
    for (const element of below) observer.observe(element);

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
