"use client";

import { useMemo, useState } from "react";
import { Check } from "@phosphor-icons/react";
import type { Product, SizeCode } from "@/lib/types";
import { SIZE_RUN, colorwayTotal, productTotal } from "@/lib/types";
import { cx } from "@/lib/format";
import { btn } from "@/lib/ui";
import { ProductCard } from "./product-card";

type Sort = "featured" | "price-asc" | "price-desc";

const SORTS: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
];

export function CategoryBrowser({ products }: { products: Product[] }) {
  const [size, setSize] = useState<SizeCode | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("featured");

  const colors = useMemo(() => {
    const seen = new Map<string, string>();
    products.forEach((p) => p.colorways.forEach((c) => seen.set(c.name, c.hex)));
    return [...seen.entries()];
  }, [products]);

  const visible = useMemo(() => {
    let list = products.filter((p) => {
      if (inStockOnly && productTotal(p) === 0) return false;
      if (color && !p.colorways.some((c) => c.name === color)) return false;
      if (size && !p.colorways.some((c) => (c.stock[size] ?? 0) > 0)) return false;
      return true;
    });

    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, size, color, inStockOnly, sort]);

  const filtered = size !== null || color !== null || inStockOnly;

  function clear() {
    setSize(null);
    setColor(null);
    setInStockOnly(false);
  }

  return (
    <>
      <div className="flex flex-col gap-5 border-y border-[var(--line)] py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <fieldset className="flex items-center gap-2">
            <legend className="sr-only">Filter by size</legend>
            <span className="text-[13px] text-[var(--ink-3)]">Size</span>
            {SIZE_RUN.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => setSize(size === s ? null : s)}
                className={cx(
                  "h-8 min-w-9 rounded-full px-2.5 text-[13px] transition-all duration-300",
                  "ease-[cubic-bezier(0.32,0.72,0,1)] ring-1",
                  // The pill stays 32px because that is the designed rhythm of
                  // the bar. The tappable area is grown to 44px underneath it.
                  "relative before:absolute before:-inset-1.5 before:content-['']",
                  size === s
                    ? "bg-[var(--ink)] text-[var(--paper)] ring-[var(--ink)]"
                    : "text-[var(--ink-2)] ring-[var(--line)] hover:ring-[var(--line-strong)]",
                )}
              >
                {s}
              </button>
            ))}
          </fieldset>

          <fieldset className="flex items-center gap-2">
            <legend className="sr-only">Filter by colour</legend>
            <span className="text-[13px] text-[var(--ink-3)]">Colour</span>
            {colors.map(([name, hex]) => (
              <button
                key={name}
                type="button"
                title={name}
                aria-label={name}
                aria-pressed={color === name}
                onClick={() => setColor(color === name ? null : name)}
                // 24px swatch inside a 44px button. Padding rather than a
                // pseudo-element, so neighbouring swatches cannot overlap each
                // other's hit area and steal the tap.
                className="flex h-11 w-11 items-center justify-center rounded-full"
              >
                <span
                  className={cx(
                    "h-6 w-6 rounded-full ring-1 transition-all duration-300",
                    color === name
                      ? "ring-[var(--ink)] ring-offset-2 ring-offset-[var(--paper)]"
                      : "ring-[var(--line-strong)] hover:ring-[var(--ink-3)]",
                  )}
                  style={{ background: hex }}
                />
              </button>
            ))}
          </fieldset>

          <button
            type="button"
            onClick={() => setInStockOnly((v) => !v)}
            aria-pressed={inStockOnly}
            className="flex h-11 items-center gap-2 text-[13px] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
          >
            <span
              className={cx(
                "flex h-[18px] w-[18px] items-center justify-center rounded-[5px] ring-1 transition-colors",
                inStockOnly
                  ? "bg-[var(--accent)] ring-[var(--accent)] text-[var(--on-accent)]"
                  : "ring-[var(--line-strong)]",
              )}
            >
              {inStockOnly && <Check size={11} weight="bold" />}
            </span>
            Hide sold out
          </button>
        </div>

        <div className="flex items-center gap-3">
          {filtered && (
            <button
              type="button"
              onClick={clear}
              className="flex h-11 items-center text-[13px] text-[var(--ink-2)] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              Clear
            </button>
          )}
          <label htmlFor="sort" className="text-[13px] text-[var(--ink-3)]">
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-11 rounded-full bg-[var(--surface)] px-4 pr-8 text-[13px] text-[var(--ink)] ring-1 ring-[var(--line)] transition-shadow hover:ring-[var(--line-strong)]"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-5 text-[13px] text-[var(--ink-3)]">
        {visible.length} {visible.length === 1 ? "style" : "styles"}
      </p>

      {visible.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-5 py-16 text-center">
          <div className="h-24 w-20 rounded-surface bg-[var(--surface-sunk)] ring-1 ring-[var(--line)]" />
          <div>
            <p className="font-[family-name:var(--font-display)] text-[20px] tracking-[-0.02em]">
              Nothing matches those filters
            </p>
            <p className="mt-2 max-w-[42ch] text-[14px] leading-relaxed text-[var(--ink-2)]">
              Try a different size or colour, or clear the filters to see the full category.
            </p>
          </div>
          <button type="button" onClick={clear} className={cx(btn.base, btn.secondary, btn.md)}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <ProductCard
              key={p.slug}
              product={p}
              priority={i < 3}
              sizes="(min-width:1024px) 31vw, (min-width:640px) 46vw, 100vw"
            />
          ))}
        </div>
      )}

      {/* Size filter narrows to styles that have that size somewhere in stock. */}
      {size && visible.length > 0 && (
        <p className="mt-8 text-[13px] text-[var(--ink-3)]">
          Showing styles with size {size} available in at least one colour. Open a style to see
          which colours still have it.
        </p>
      )}
    </>
  );
}
