"use client";

import { useEffect, useRef, useState } from "react";
import type { AboutPage } from "@/content/types";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Portrait } from "./Portrait";

/**
 * Team (DESIGN-SCHEMA.md 3.3): sticky B&W avatar list on the left (active one highlighted),
 * large B&W portraits in a purple frame on the right, names in the handwritten face.
 * Below lg the sticky list is hidden and the portraits form a plain card list.
 */
export function TeamSection({ team }: { team: AboutPage["team"] }) {
  const [activeId, setActiveId] = useState<string | undefined>(team.members[0]?.id);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || !("IntersectionObserver" in window)) return;
    // A thin band in the middle of the viewport: the portrait crossing it is the active one.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId((entry.target as HTMLElement).dataset.member);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const item of list.querySelectorAll<HTMLElement>("[data-member]")) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="zespol" aria-labelledby="team-title" className="py-16 lg:py-32">
      <Container>
        <SectionHeader id="team-title" badge={team.badge} title={team.title} lead={team.lead} />
        <p className="mt-4 text-center font-mono text-xs text-text-muted">{team.draftNote}</p>

        <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
          <nav aria-label={team.listLabel} className="hidden lg:block">
            <ul className="sticky top-28 flex flex-col gap-2">
              {team.members.map((member) => {
                const active = member.id === activeId;
                return (
                  <li key={member.id}>
                    <a
                      href={`#team-${member.id}`}
                      aria-current={active ? "true" : undefined}
                      className={cn(
                        "flex min-h-14 items-center gap-3 rounded-2xl border p-2 pr-4 transition-colors duration-150",
                        active
                          ? "border-glow-border bg-surface-2 text-text-primary"
                          : "border-transparent text-text-muted hover:bg-white/5 hover:text-text-primary",
                      )}
                    >
                      <span
                        className={cn(
                          "w-10 shrink-0 overflow-hidden rounded-xl transition-opacity duration-150",
                          active ? "opacity-100 ring-2 ring-accent" : "opacity-60",
                        )}
                      >
                        <Portrait photo={member.photo} alt="" sizes="40px" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold">{member.name}</span>
                        <span className="block truncate text-xs text-text-muted">{member.role}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <ul ref={listRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:gap-20">
            {team.members.map((member) => (
              <li key={member.id} id={`team-${member.id}`} data-member={member.id}>
                <article className="grid gap-5 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:items-end lg:gap-10">
                  <div className="rounded-[20px] border border-glow-border bg-surface bg-glow-bottom p-2">
                    <div className="overflow-hidden rounded-[14px]">
                      <Portrait photo={member.photo} alt={member.photoAlt} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" />
                    </div>
                  </div>
                  <div className="lg:pb-6">
                    <h3 className="font-hand text-[34px] leading-10 text-text-primary lg:text-[44px] lg:leading-[52px]">
                      {member.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-medium tracking-[0.08em] text-accent-hover uppercase">
                      {member.role}
                    </p>
                    <p className="mt-3 max-w-[440px] text-[15px] leading-6 text-text-secondary">{member.bio}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
