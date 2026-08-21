"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Minus, Plus } from "@phosphor-icons/react";
import { cx, price } from "@/lib/format";
import { DELIVERY } from "@/lib/policies";
import { btn, btnIcon } from "@/lib/ui";
import { useCart } from "./cart-provider";

export function CartDrawer() {
  const { lines, subtotal, isOpen, close, setQty, remove } = useCart();
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  const remaining = DELIVERY.freeShippingThreshold - subtotal;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <motion.button
            type="button"
            aria-label="Close bag"
            onClick={close}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 h-full w-full cursor-default bg-[var(--ink)]/25 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduce ? undefined : { x: "100%" }}
            transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-[var(--paper)] shadow-[var(--elev-4)] outline-none"
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-5">
              <h2 className="font-[family-name:var(--font-display)] text-[20px] tracking-[-0.02em]">
                Your bag
              </h2>
              <button
                type="button"
                onClick={close}
                className="text-[13px] text-[var(--ink-2)] underline underline-offset-4 hover:text-[var(--ink)]"
              >
                Close
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-10 text-center">
                <div className="h-24 w-20 rounded-surface bg-[var(--surface-sunk)] ring-1 ring-[var(--line)] shadow-[var(--well)]" />
                <div>
                  <p className="font-[family-name:var(--font-display)] text-[19px] tracking-[-0.02em]">
                    Nothing in here yet
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-2)]">
                    Start with the pieces that get worn the most.
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href="/women" onClick={close} className={cx(btn.base, btn.secondary, btn.sm)}>
                    Women
                  </Link>
                  <Link href="/men" onClick={close} className={cx(btn.base, btn.secondary, btn.sm)}>
                    Men
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-[var(--line)] overflow-y-auto px-6">
                  {lines.map((l) => (
                    <li key={l.key} className="flex gap-4 py-5">
                      <div
                        className="h-24 w-20 shrink-0 rounded-inner ring-1 ring-[var(--line)] shadow-[var(--elev-1),var(--sheen-soft)]"
                        style={{ background: l.hex }}
                      />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <Link
                            href={`/product/${l.slug}`}
                            onClick={close}
                            className="truncate text-[15px] text-[var(--ink)] hover:underline hover:underline-offset-4"
                          >
                            {l.name}
                          </Link>
                          <p className="tnum shrink-0 text-[14px]">{price(l.price * l.qty)}</p>
                        </div>
                        <p className="mt-1 text-[13px] text-[var(--ink-3)]">
                          {l.color}, size {l.size}
                        </p>

                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="flex items-center gap-1 rounded-full bg-[color:var(--surface)] bg-[image:var(--face-quiet)] ring-1 ring-[var(--line)] shadow-[var(--elev-1)]">
                            <button
                              type="button"
                              aria-label="Reduce quantity"
                              onClick={() => setQty(l.key, l.qty - 1)}
                              className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                            >
                              <Minus size={13} weight="light" />
                            </button>
                            <span className="tnum w-6 text-center text-[13px]">{l.qty}</span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              disabled={l.qty >= l.max}
                              onClick={() => setQty(l.key, l.qty + 1)}
                              className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] disabled:opacity-35"
                            >
                              <Plus size={13} weight="light" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(l.key)}
                            className="flex h-11 items-center text-[12px] text-[var(--ink-3)] underline underline-offset-4 hover:text-[var(--ink)]"
                          >
                            Remove
                          </button>
                        </div>
                        {l.qty >= l.max && (
                          <p className="mt-2 text-[12px] text-[var(--highlight)]">
                            That is all we have in this size.
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[var(--line)] px-6 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[14px] text-[var(--ink-2)]">Subtotal</span>
                    <span className="tnum font-[family-name:var(--font-display)] text-[22px] tracking-[-0.02em]">
                      {price(subtotal)}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] text-[var(--ink-3)]">
                    {remaining > 0 ? (
                      <>
                        <span className="tnum font-medium text-[var(--highlight)]">
                          {price(remaining)}
                        </span>{" "}
                        away from free delivery.
                      </>
                    ) : (
                      "Delivery is on us. Duties and taxes included."
                    )}
                  </p>
                  <button type="button" className={cx(btn.base, btn.primary, btn.lg, "mt-4 w-full pr-2")}>
                    Checkout
                    <span className={btnIcon}>
                      <ArrowRight size={15} weight="light" />
                    </span>
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
