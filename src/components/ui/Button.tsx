import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";

const base =
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold tracking-[-0.01em] " +
  "transition-[background-color,color,transform,translate,scale] duration-150 ease-[var(--ease-out)] active:scale-[0.98] " +
  "aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:active:scale-100";

const variants: Record<Variant, string> = {
  primary:
    // Gradient + two-layer outer glow + translucent outer ring (.cta-ring); hover lifts 1px.
    "cta-ring bg-accent-gradient text-on-accent " +
    "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18),0_0_28px_rgba(168,85,247,0.5),0_0_60px_rgba(192,38,211,0.22)] " +
    "[@media(hover:hover)]:hover:-translate-y-px aria-disabled:hover:translate-y-0 motion-reduce:hover:translate-y-0",
  secondary:
    "bg-white/5 text-text-primary shadow-[inset_0_0_0_1px_var(--border),inset_0_1px_0_rgba(255,255,255,0.04)] hover:bg-white/8",
  ghost: "font-medium text-text-muted hover:bg-white/5 hover:text-text-primary",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[15px]",
  sm: "h-9 px-3.5 text-sm",
};

type StyleProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function buttonClasses({ variant = "primary", size = "md", className }: Omit<StyleProps, "children">) {
  // Ghost buttons have a single compact size (h 36px, px 12px, 14px).
  const sizeClasses = variant === "ghost" ? "h-9 px-3 text-sm" : sizes[size];
  return cn(base, variants[variant], sizeClasses, className);
}

type ButtonLinkProps = StyleProps & Omit<ComponentPropsWithoutRef<"a">, "className" | "children">;

/** Link styled as a button. In-page anchors (#id) render a plain <a>, routes use next/link. */
export function ButtonLink({ variant, size, className, children, href = "#", ...rest }: ButtonLinkProps) {
  const classes = buttonClasses({ variant, size, className });
  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

type ButtonProps = StyleProps & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export function Button({ variant, size, className, children, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...rest}>
      {children}
    </button>
  );
}
