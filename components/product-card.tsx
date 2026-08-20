"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { colorwayTotal, stockState } from "@/lib/types";
import { cx, price } from "@/lib/format";
import { ProductMedia } from "./product-media";
import { StockBadge } from "./stock-badge";

export function ProductCard({
  product,
  sizes = "(min-width:1280px) 24vw, (min-width:768px) 33vw, 100vw",
  priority = false,
}: {
  product: Product;
  sizes?: string;
  priority?: boolean;
}) {
  const [active, setActive] = useState(0);
  const colorway = product.colorways[active];
  const units = colorwayTotal(colorway);
  const state = stockState(units);
  const onSale = typeof product.compareAtPrice === "number";

  return (
    <article className="group/card flex flex-col">
      <Link
        href={`/product/${product.slug}`}
        aria-label={`${product.name}, ${colorway.name}`}
        className={cx(
          "group block rounded-bezel bg-[var(--surface)]/50 p-1.5 ring-1 ring-[var(--line)]",
          "transition-[transform,box-shadow,border-color] duration-700",
          "ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform",
          "hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] hover:ring-[var(--line-strong)]",
        )}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-surface bg-[var(--surface-sunk)]">
          <ProductMedia
            colorway={colorway}
            name={product.name}
            sizes={sizes}
            priority={priority}
          />

          {state === "out" && (
            <div className="absolute inset-0 flex items-end bg-[var(--paper)]/55 p-4 backdrop-blur-[2px]">
              <StockBadge quantity={0} />
            </div>
          )}

          {state !== "out" && product.flag === "new" && (
            <span className="absolute left-4 top-4 rounded-inner bg-[var(--surface)]/90 px-2.5 py-1 text-[11px] font-medium tracking-[0.06em] text-[var(--ink)] ring-1 ring-[var(--line)]">
              New
            </span>
          )}

          {state === "low" && (
            <span className="absolute right-4 top-4">
              <StockBadge quantity={units} />
            </span>
          )}
        </div>

        <div className="flex items-start justify-between gap-4 px-3 pb-1 pt-4">
          <h3 className="font-[family-name:var(--font-display)] text-[17px] leading-tight tracking-[-0.02em] text-[var(--ink)]">
            {product.name}
          </h3>
          <p className="tnum shrink-0 text-right text-[15px] text-[var(--ink)]">
            {price(product.price)}
            {onSale && (
              <span className="ml-2 text-[13px] text-[var(--ink-3)] line-through">
                {price(product.compareAtPrice!)}
              </span>
            )}
          </p>
        </div>

        <p className="line-clamp-1 px-3 text-[13.5px] leading-relaxed text-[var(--ink-2)]">
          {product.shortDescription}
        </p>
      </Link>

      <div className="mt-3 flex items-center gap-2 px-3 pb-1">
        {product.colorways.map((c, i) => {
          const soldOut = colorwayTotal(c) === 0;
          return (
            <button
              key={c.name}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-label={`Show ${c.name}${soldOut ? ", sold out" : ""}`}
              aria-pressed={i === active}
              className={cx(
                "relative h-5 w-5 rounded-full ring-1 transition-all duration-300",
                "ease-[cubic-bezier(0.32,0.72,0,1)]",
                i === active
                  ? "ring-[var(--ink)] ring-offset-2 ring-offset-[var(--paper)]"
                  : "ring-[var(--line-strong)] hover:ring-[var(--ink-3)]",
                soldOut && "opacity-40",
              )}
              style={{ background: c.hex }}
            />
          );
        })}
        <span className="ml-1 text-[12px] text-[var(--ink-3)]">{colorway.name}</span>
      </div>
    </article>
  );
}

/** Matches the card footprint so the grid does not jump while data loads. */
export function ProductCardSkeleton() {
  return (
    <div className="rounded-bezel p-1.5 ring-1 ring-[var(--line)]">
      <div className="skeleton aspect-[4/5] rounded-surface" />
      <div className="space-y-2 px-3 pb-2 pt-4">
        <div className="skeleton h-4 w-2/3 rounded-full" />
        <div className="skeleton h-3 w-full rounded-full" />
        <div className="skeleton h-5 w-24 rounded-full" />
      </div>
    </div>
  );
}
