import Link from "next/link";
import { CATEGORIES } from "@/lib/types";
import { cx } from "@/lib/format";
import { shell } from "@/lib/ui";
import { CONTACT } from "@/lib/policies";
import { COMPANY_NAV, HELP_NAV, LEGAL_NAV } from "@/components/content/blocks";
import { NewsletterForm } from "./newsletter-form";

/* The three link groups and the address are the ones the content pages use, so
   the footer and the sidebar of every help page can never drift apart. */

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-[var(--line)] bg-[var(--paper-2)]">
      <div className={cx(shell, "py-16 md:py-20")}>
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="font-[family-name:var(--font-display)] text-[26px] tracking-[-0.03em] text-[var(--ink)]">
              Balanced
            </p>
            <p className="mt-3 max-w-[38ch] text-[14px] leading-relaxed text-[var(--ink-2)]">
              Considered basics, cut and sewn in Egypt. One block, one palette, pieces that
              keep working together season after season.
            </p>
            <div className="mt-8">
              <NewsletterForm />
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[13px] font-medium text-[var(--ink)]">Shop</h3>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((c) => (
                <li key={`${c.gender}-${c.slug}`}>
                  <Link
                    href={`/${c.gender}/${c.slug}`}
                    className="text-[13.5px] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                  >
                    {c.gender === "women" ? "Women" : "Men"} {c.label.toLowerCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[13px] font-medium text-[var(--ink)]">Help</h3>
            <ul className="mt-4 space-y-2.5">
              {HELP_NAV.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[13.5px] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[13px] font-medium text-[var(--ink)]">Company</h3>
            <ul className="mt-4 space-y-2.5">
              {COMPANY_NAV.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[13.5px] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <address className="mt-6 text-[13px] not-italic leading-relaxed text-[var(--ink-3)]">
              Studio and returns
              {CONTACT.address.slice(1).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--line)] pt-6 text-[12.5px] text-[var(--ink-3)] sm:flex-row sm:items-center sm:justify-between">
          <p>Balanced, Cairo. All rights reserved.</p>
          <div className="flex gap-5">
            {LEGAL_NAV.map((l) => (
              <Link key={l.href} href={l.href} className="transition-colors hover:text-[var(--ink)]">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
