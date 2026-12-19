import { Bot, ChevronRight, Globe, GraduationCap, LayoutDashboard, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { Dictionary, OfferIcon } from "@/content/types";
import { cn } from "@/lib/cn";

export const OFFER_ICONS: Record<OfferIcon, LucideIcon> = {
  globe: Globe,
  dashboard: LayoutDashboard,
  smartphone: Smartphone,
  workflow: Workflow,
  bot: Bot,
  graduation: GraduationCap,
};

type OfferListProps = {
  offer: Dictionary["nav"]["offer"];
  /** Number of columns from the sm breakpoint up. */
  columns?: 1 | 2;
  onNavigate?: () => void;
  className?: string;
};

/** Offer items with purple icon squares, descriptions and "soon" badges. Shared by the mega-menu and the menu sheet. */
export function OfferList({ offer, columns = 2, onNavigate, className }: OfferListProps) {
  return (
    <div className={className}>
      <p className="px-3 text-[11px] font-semibold tracking-[0.12em] text-text-muted uppercase">{offer.menuTitle}</p>
      <ul className={cn("mt-2 grid gap-1", columns === 2 && "sm:grid-cols-2")}>
        {offer.items.map((item) => {
          const Icon = OFFER_ICONS[item.icon];
          return (
            <li key={item.title}>
              <Link
                href={item.href}
                prefetch={item.planned ? false : undefined}
                onClick={onNavigate}
                className="group flex min-h-11 gap-3 rounded-xl p-3 transition-colors duration-150 hover:bg-white/[0.04]"
              >
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-glow-border bg-accent-tint text-accent-hover"
                >
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-sm font-semibold text-text-primary">{item.title}</span>
                    {item.soon ? (
                      <span className="inline-flex h-5 items-center rounded-full border border-glow-border bg-accent-tint px-2 text-[11px] font-medium text-accent-hover">
                        {offer.soonBadge}
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-5 text-text-muted">{item.description}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <ul className="mt-1 flex flex-wrap gap-x-2 border-t border-border pt-1">
        {[{ href: offer.allHref, label: offer.allLabel }, ...offer.moreLinks].map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              className="inline-flex min-h-11 items-center gap-1 rounded-xl px-3 text-sm font-semibold text-text-primary transition-colors duration-150 hover:text-accent-hover"
            >
              {link.label}
              <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
