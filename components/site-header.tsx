"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Handbag } from "@phosphor-icons/react";
import { CATEGORIES, GENDERS } from "@/lib/types";
import { cx, price } from "@/lib/format";
import { shell } from "@/lib/ui";
import { DELIVERY, RETURNS } from "@/lib/policies";
import { COMPANY_NAV, HELP_NAV, LEGAL_NAV } from "@/components/content/blocks";
import { useCart } from "./cart/cart-provider";

/**
 * One description of the primary nav, used by the desktop bar, the desktop
 * dropdown and the mobile sheet. Adding a section here puts it in all three.
 *
 * `blurb` is what separates the two kinds of panel: the shopping menus get the
 * rich three-up cards, the reference menus get a plain list.
 */
interface MenuLink {
  label: string;
  href: string;
  blurb?: string;
}

interface Menu {
  key: string;
  label: string;
  href: string;
  links: MenuLink[];
}

function buildMenus(): Menu[] {
  const genders: Menu[] = GENDERS.map((g) => ({
    key: g.slug,
    label: g.label,
    href: `/${g.slug}`,
    links: CATEGORIES.filter((c) => c.gender === g.slug).map((c) => ({
      label: c.label,
      href: `/${c.gender}/${c.slug}`,
      blurb: c.blurb,
    })),
  }));

  return [
    ...genders,
    // Neither section has an index page, so the label lands on its first entry
    // rather than a route that does not exist.
    { key: "about", label: "About", href: COMPANY_NAV[0].href, links: COMPANY_NAV },
    { key: "help", label: "Help", href: HELP_NAV[0].href, links: HELP_NAV },
  ];
}

export function SiteHeader() {
  const MENUS = buildMenus();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, open } = useCart();
  const reduce = useReducedMotion();
  const pathname = usePathname();

  // A completed navigation should never leave the sheet or a panel hanging.
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const panel = MENUS.find((m) => m.key === openMenu);
  const rich = Boolean(panel?.links.some((l) => l.blurb));

  /** Marks the section you are in, so the bar answers "where am I". */
  function isCurrent(menu: Menu) {
    if (menu.key === "help") return pathname.startsWith("/help") || pathname === "/size-guide";
    return pathname === menu.href || pathname.startsWith(`${menu.href}/`);
  }

  return (
    <>
      {/* Real information, not decoration, and read from the policy file so it
          cannot disagree with the delivery page. The height is a minimum rather
          than fixed, because this wraps to two lines on a narrow phone. */}
      <div className="border-b border-[var(--line)] bg-[var(--paper-2)]">
        <div className={cx(shell, "flex min-h-9 items-center justify-center py-1.5")}>
          <p className="text-balance text-center text-[12px] leading-snug text-[var(--ink-2)]">
            Free delivery across Egypt over {price(DELIVERY.freeShippingThreshold)}. Exchanges
            open for {RETURNS.windowDays} days.
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-40" onMouseLeave={() => setOpenMenu(null)}>
        <div className={cx(shell, "pt-4")}>
          <nav
            aria-label="Primary"
            className={cx(
              "flex h-16 items-center justify-between gap-4 rounded-full px-3 pl-5 sm:gap-6 sm:pl-6",
              "bg-[var(--surface)]/78 backdrop-blur-xl",
              "ring-1 ring-[var(--line)] shadow-[var(--elev-2),var(--sheen)]",
            )}
          >
            <Link
              href="/"
              className="font-[family-name:var(--font-display)] text-[20px] tracking-[-0.04em] text-[var(--ink)]"
            >
              Balanced
            </Link>

            <ul className="hidden items-center gap-1 md:flex">
              {MENUS.map((m) => (
                <li
                  key={m.key}
                  onMouseEnter={() => setOpenMenu(m.key)}
                  onFocus={() => setOpenMenu(m.key)}
                >
                  <Link
                    href={m.href}
                    aria-current={isCurrent(m) ? "page" : undefined}
                    aria-expanded={openMenu === m.key}
                    className={cx(
                      "relative rounded-full px-4 py-2 text-[14px] transition-colors duration-300",
                      openMenu === m.key || isCurrent(m)
                        ? "bg-[var(--paper-2)] text-[var(--ink)]"
                        : "text-[var(--ink-2)] hover:text-[var(--ink)]",
                    )}
                  >
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={open}
                aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}
                className="press flex h-11 items-center gap-2 rounded-full bg-[color:var(--paper-2)] bg-[image:var(--face-quiet)] px-4 text-[var(--ink)] ring-1 ring-[var(--line)] shadow-[var(--sheen-soft)] hover:ring-[var(--line-strong)] [--rest-shadow:var(--elev-1)] [--lift-shadow:var(--elev-2)]"
              >
                <Handbag size={19} weight="light" />
                <span className="tnum text-[13px]">{count}</span>
              </button>

              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
                className="relative flex h-11 w-11 items-center justify-center md:hidden"
              >
                <span
                  className={cx(
                    "absolute h-px w-5 bg-[var(--ink)] transition-transform duration-500",
                    "ease-[cubic-bezier(0.32,0.72,0,1)]",
                    mobileOpen ? "rotate-45" : "-translate-y-[3px]",
                  )}
                />
                <span
                  className={cx(
                    "absolute h-px w-5 bg-[var(--ink)] transition-transform duration-500",
                    "ease-[cubic-bezier(0.32,0.72,0,1)]",
                    mobileOpen ? "-rotate-45" : "translate-y-[3px]",
                  )}
                />
              </button>
            </div>
          </nav>
        </div>

        {/* Panel under the pill. Opens on hover and on keyboard focus, closes
            when the pointer leaves the header or the route changes. */}
        <AnimatePresence>
          {panel && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className={cx(shell, "hidden pt-2 md:block")}
            >
              <div className="rounded-bezel bg-[var(--surface)]/92 p-2 shadow-[var(--elev-4),var(--sheen)] ring-1 ring-[var(--line)] backdrop-blur-xl">
                {/* The shopping menus are three even cards. The reference
                    menus have four and five entries, so they flow instead of
                    forcing an awkward last row. */}
                <div className={cx("gap-2", rich ? "grid grid-cols-3" : "flex flex-wrap")}>
                  {panel.links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={() => setOpenMenu(null)}
                      className={cx(
                        "group rounded-surface p-5 transition-colors duration-300 hover:bg-[var(--paper-2)]",
                        !rich && "min-w-[170px] flex-1",
                      )}
                    >
                      <p
                        className={cx(
                          "text-[var(--ink)]",
                          rich
                            ? "font-[family-name:var(--font-display)] text-[19px] tracking-[-0.02em]"
                            : "text-[14.5px]",
                        )}
                      >
                        {l.label}
                      </p>
                      {l.blurb && (
                        <p className="mt-1.5 max-w-[34ch] text-[13px] leading-relaxed text-[var(--ink-2)]">
                          {l.blurb}
                        </p>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile sheet. Scrolls as one column, and the padding clears the iOS
          home indicator so the last link is never under it. */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[var(--paper)]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex min-h-full flex-col px-5 pt-24 pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="absolute right-5 top-[72px] flex h-11 items-center px-2 text-[13px] text-[var(--ink-2)] underline underline-offset-4"
              >
                Close
              </button>

              <nav aria-label="Mobile" className="flex flex-col gap-9">
                {GENDERS.map((g, gi) => (
                  <motion.div
                    key={g.slug}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.08 + gi * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={`/${g.slug}`}
                      className="font-[family-name:var(--font-display)] text-[40px] leading-none tracking-[-0.04em] text-[var(--ink)]"
                    >
                      {g.label}
                    </Link>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {CATEGORIES.filter((c) => c.gender === g.slug).map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/${g.slug}/${c.slug}`}
                            className="press inline-flex h-11 items-center rounded-full bg-[color:var(--surface)] bg-[image:var(--face-quiet)] px-4 text-[14px] text-[var(--ink-2)] ring-1 ring-[var(--line)] [--rest-shadow:var(--elev-1)] [--lift-shadow:var(--elev-2)]"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}

                {/* Help and About were footer-only before, which meant a phone
                    had to scroll a whole page to reach a delivery rate. */}
                {[
                  { title: "Help", links: HELP_NAV },
                  { title: "About", links: COMPANY_NAV },
                ].map((group, i) => (
                  <motion.div
                    key={group.title}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.24 + i * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--ink-3)]">
                      {group.title}
                    </p>
                    <ul className="mt-3 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                      {group.links.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            className="flex h-12 items-center text-[16px] text-[var(--ink-2)]"
                          >
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}

                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex gap-5 text-[13px] text-[var(--ink-3)]"
                >
                  {LEGAL_NAV.map((l) => (
                    <Link key={l.href} href={l.href} className="flex h-11 items-center">
                      {l.label}
                    </Link>
                  ))}
                </motion.div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
