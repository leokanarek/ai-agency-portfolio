import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import type { Dictionary } from "@/content/types";
import { Container } from "@/components/ui/Section";
import { Logo } from "@/components/ui/Logo";

type SiteFooterProps = { footer: Dictionary["footer"]; nav: Dictionary["nav"]; siteName: string };

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-text-muted transition-colors duration-150 hover:text-text-primary";
const titleClass = "font-mono text-xs font-medium tracking-[0.08em] text-text-muted uppercase";

export function SiteFooter({ footer, nav, siteName }: SiteFooterProps) {
  return (
    <footer className="border-t border-border bg-bg">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
        <div className="sm:col-span-2 lg:col-span-5">
          <Link href="/" aria-label={nav.homeLabel} className="-mx-1 inline-flex min-h-11 items-center rounded-lg px-1">
            <Logo name={siteName} />
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-[22px] text-text-muted">{footer.tagline}</p>
          <p className="mt-2 text-sm text-text-muted">{footer.nameNote}</p>
        </div>

        <div className="lg:col-span-3">
          <h2 className={titleClass}>{footer.contactTitle}</h2>
          <ul className="mt-2">
            <li>
              <a href={footer.emailHref} className={`${linkClass} gap-2 break-all`}>
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                {footer.email}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-2 text-sm text-text-muted">
              <Phone size={16} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
              {footer.phone}
            </li>
            <li className="flex min-h-11 items-center text-sm break-all text-text-muted">{footer.domain}</li>
          </ul>
        </div>

        <nav aria-label={footer.navTitle} className="lg:col-span-2">
          <h2 className={titleClass}>{footer.navTitle}</h2>
          <ul className="mt-2">
            {[{ href: nav.offer.allHref, label: nav.offer.label }, ...nav.links].map((link) => (
              <li key={link.href}>
                <Link href={link.href} prefetch={"planned" in link && link.planned ? false : undefined} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h2 className={titleClass}>{footer.legalTitle}</h2>
          <ul className="mt-2">
            <li>
              <Link href="/polityka-prywatnosci" className={linkClass}>
                {footer.privacyLabel}
              </Link>
            </li>
          </ul>
        </div>
      </Container>
      <Container className="border-t border-border py-6">
        <p className="text-sm text-text-muted">{footer.copyright}</p>
      </Container>
    </footer>
  );
}
