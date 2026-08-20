"use client";

import { useState } from "react";
import { SIZE_CHARTS, toInches } from "@/lib/size-charts";
import { cx } from "@/lib/format";
import { display } from "@/lib/ui";

export function SizeTables() {
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const charts = Object.values(SIZE_CHARTS);

  return (
    <>
      <div className="flex items-center gap-3">
        <span className="text-[13px] text-[var(--ink-3)]">Units</span>
        <div className="flex rounded-full p-0.5 ring-1 ring-[var(--line)]">
          {(["cm", "in"] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnit(u)}
              aria-pressed={unit === u}
              className={cx(
                "h-8 rounded-full px-4 text-[13px] transition-colors duration-300",
                unit === u
                  ? "bg-[var(--ink)] text-[var(--paper)]"
                  : "text-[var(--ink-2)] hover:text-[var(--ink)]",
              )}
            >
              {u}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 space-y-14">
        {charts.map((chart) => (
          <section key={chart.kind}>
            <h2 className={cx(display, "text-[22px] text-[var(--ink)]")}>{chart.title}</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[460px] border-collapse text-left">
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
            <ul className="mt-4 space-y-1.5">
              {chart.notes.map((n) => (
                <li key={n} className="text-[13.5px] leading-relaxed text-[var(--ink-2)]">
                  {n}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
