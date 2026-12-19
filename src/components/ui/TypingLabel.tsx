import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * Label that "types itself" once, followed by a blinking caret (DESIGN-SCHEMA.md 2.1).
 * Pure CSS: every character fades in via opacity with a staggered delay, so the width is final
 * from the first paint (no layout shift). Screen readers get the plain text; reduced motion shows it at once.
 */
export function TypingLabel({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="whitespace-pre">
        {Array.from(text).map((char, index) => (
          <span key={index} className="type-char" style={{ "--i": index } as CSSProperties}>
            {char}
          </span>
        ))}
      </span>
      <span aria-hidden="true" className="type-caret ml-px font-light">
        |
      </span>
    </span>
  );
}
