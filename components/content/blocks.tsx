import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/format";
import { display, shell } from "@/lib/ui";
import { Reveal } from "@/components/reveal";

/* Shared furniture for the help, company and legal pages. These are reference
   documents, so they use one consistent template rather than a different
   composition each time. Someone checking a delivery fee should not have to
   relearn the page. */

export const HELP_NAV = [
  { label: "Delivery", href: "/help/delivery" },
  { label: "Exchanges and returns", href: "/help/returns" },
  { label: "Size guide", href: "/size-guide" },
  { label: "Fabric and care", href: "/help/care" },
  { label: "Contact", href: "/help/contact" },
];

export const COMPANY_NAV = [
  { label: "About Balanced", href: "/about" },
  { label: "Where we make", href: "/about/making" },
  { label: "Stockists", href: "/about/stockists" },
  { label: "Work with us", href: "/about/careers" },
];

export const LEGAL_NAV = [
  { label: "Privacy", href: "/legal/privacy" },
  { label: "Terms", href: "/legal/terms" },
];

export function ContentPage({
  section,
  title,
  lede,
  nav,
  current,
  updated,
  children,
}: {
  section: string;
  title: string;
  lede: string;
  nav: { label: string; href: string }[];
  current: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className={cx(shell, "pb-24 pt-10 md:pt-14")}>
      <nav aria-label="Breadcrumb" className="text-[13px] text-[var(--ink-3)]">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="transition-colors hover:text-[var(--ink)]">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-[var(--ink-2)]">{section}</li>
        </ol>
      </nav>

      <Reveal>
        <header className="max-w-[46ch] py-8 md:py-10">
          <h1 className={cx(display, "text-[clamp(2.25rem,5vw,3.25rem)] text-[var(--ink)]")}>
            {title}
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[var(--ink-2)]">{lede}</p>
        </header>
      </Reveal>

      <div className="grid gap-10 border-t border-[var(--line)] pt-10 md:grid-cols-12 md:gap-10">
        <aside className="md:col-span-3">
          <nav aria-label={`${section} pages`} className="md:sticky md:top-28">
            <ul className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:mx-0 md:flex-col md:gap-1 md:overflow-visible md:px-0">
              {nav.map((item) => {
                const active = item.href === current;
                return (
                  <li key={item.href} className="shrink-0">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cx(
                        "block whitespace-nowrap rounded-full px-4 py-2 text-[13.5px] transition-colors duration-300 md:whitespace-normal",
                        active
                          ? "bg-[var(--paper-2)] text-[var(--ink)] ring-1 ring-[var(--line)] shadow-[var(--sheen-soft)]"
                          : "text-[var(--ink-2)] hover:bg-[var(--paper-2)] hover:text-[var(--ink)]",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <div className="md:col-span-8 md:col-start-5">
          {children}
          {updated && (
            <p className="mt-16 border-t border-[var(--line)] pt-6 text-[12.5px] text-[var(--ink-3)]">
              Last updated {updated}.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/** The answer, before the detail. Every help page opens with one. */
export function ShortVersion({ points }: { points: string[] }) {
  return (
    <div className="rounded-bezel bg-[var(--paper-2)] p-6 ring-1 ring-[var(--line)] shadow-[var(--elev-1),var(--sheen-soft)] md:p-7">
      <h2 className="text-[13px] font-medium text-[var(--ink)]">The short version</h2>
      <ul className="mt-3 space-y-2">
        {points.map((p) => (
          <li key={p} className="flex gap-3 text-[14.5px] leading-relaxed text-[var(--ink-2)]">
            <span aria-hidden className="mt-[9px] h-px w-3 shrink-0 bg-[var(--line-strong)]" />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Section({
  title,
  children,
  id,
}: {
  title: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="mt-12 first:mt-10">
      <h2 className={cx(display, "text-[22px] text-[var(--ink)] md:text-[25px]")}>{title}</h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[var(--ink-2)]">
        {children}
      </div>
    </section>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-[var(--ink-2)]">
          <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-[var(--line-strong)]" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Numbered process. Used for returns and for wholesale enquiries. */
export function Steps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="rounded-surface bg-[color:var(--surface)] bg-[image:var(--face-quiet)] p-5 ring-1 ring-[var(--line)] shadow-[var(--elev-1)]"
        >
          <span className="tnum text-[12px] text-[var(--ink-3)]">{i + 1}</span>
          <h3 className="mt-1 text-[15px] font-medium text-[var(--ink)]">{s.title}</h3>
          <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-2)]">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function DataTable({
  columns,
  rows,
  caption,
}: {
  columns: string[];
  rows: ReactNode[][];
  caption?: string;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse text-left">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-[var(--line-strong)]">
            {columns.map((c) => (
              <th key={c} scope="col" className="py-2.5 pr-5 text-[12px] font-medium text-[var(--ink-3)]">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-[var(--line)] last:border-0">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={cx(
                    "py-3.5 pr-5 align-top text-[14px] leading-relaxed",
                    j === 0 ? "font-medium text-[var(--ink)]" : "text-[var(--ink-2)]",
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Definition style pairs, for payment methods and care groups. */
export function DefinitionList({ items }: { items: { term: string; detail: ReactNode }[] }) {
  return (
    <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.term}>
          <dt className="text-[14.5px] font-medium text-[var(--ink)]">{item.term}</dt>
          <dd className="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-2)]">{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Legal or regulatory context, set apart from the brand's own promises. */
export function LawNote({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-surface border-l-2 border-[var(--accent)] bg-[var(--accent-soft)] p-5">
      <p className="text-[14px] leading-relaxed text-[var(--ink-2)]">{children}</p>
    </div>
  );
}
