"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SIZE_CHARTS, toInches, type ChartKind } from "@/lib/size-charts";
import { cx } from "@/lib/format";

export function SizeChartDialog({
  kind,
  open,
  onClose,
}: {
  kind: ChartKind;
  open: boolean;
  onClose: () => void;
}) {
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const reduce = useReducedMotion();
  const chart = SIZE_CHARTS[kind];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
          <motion.button
            type="button"
            aria-label="Close size guide"
            onClick={onClose}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 h-full w-full cursor-default bg-[var(--ink)]/30 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-chart-title"
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl rounded-t-bezel bg-[var(--paper)] p-6 shadow-[var(--shadow-lift)] ring-1 ring-[var(--line)] sm:rounded-bezel md:p-8"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <h2
                  id="size-chart-title"
                  className="font-[family-name:var(--font-display)] text-[24px] tracking-[-0.03em] text-[var(--ink)]"
                >
                  Size guide
                </h2>
                <p className="mt-1 text-[13.5px] text-[var(--ink-2)]">{chart.title}</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex rounded-full p-0.5 ring-1 ring-[var(--line)]">
                  {(["cm", "in"] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnit(u)}
                      aria-pressed={unit === u}
                      className={cx(
                        "h-7 rounded-full px-3 text-[12px] transition-colors duration-300",
                        unit === u
                          ? "bg-[var(--ink)] text-[var(--paper)]"
                          : "text-[var(--ink-2)] hover:text-[var(--ink)]",
                      )}
                    >
                      {u}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[13px] text-[var(--ink-2)] underline underline-offset-4 hover:text-[var(--ink)]"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--line-strong)]">
                    <th scope="col" className="py-2.5 pr-4 text-[12px] font-medium text-[var(--ink-3)]">
                      Size
                    </th>
                    {chart.columns.map((c) => (
                      <th
                        key={c}
                        scope="col"
                        className="py-2.5 pr-4 text-[12px] font-medium text-[var(--ink-3)]"
                      >
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {chart.rows.map((row) => (
                    <tr key={row.size} className="border-b border-[var(--line)] last:border-0">
                      <th scope="row" className="py-3 pr-4 text-[14px] font-medium text-[var(--ink)]">
                        {row.size}
                      </th>
                      {row.values.map((v, i) => (
                        <td key={i} className="tnum py-3 pr-4 text-[14px] text-[var(--ink-2)]">
                          {unit === "cm" ? v : toInches(v)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="mt-5 space-y-1.5">
              {chart.notes.map((n) => (
                <li key={n} className="text-[13px] leading-relaxed text-[var(--ink-2)]">
                  {n}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
