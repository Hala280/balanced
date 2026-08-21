"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { colorwayTotal, stockState } from "@/lib/types";
import { cx, price } from "@/lib/format";
import { bezel, wellEdge } from "@/lib/ui";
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
        // `bezel` carries the lift and the shadow bloom, on the same curve and
        // duration the image inside scales on, so the card moves as one object.
        className={cx(bezel, "group block hover:ring-[var(--line-strong)]")}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-surface bg-[var(--surface-sunk)]">
          <ProductMedia
            colorway={colorway}
            name={product.name}
            sizes={sizes}
            priority={priority}
          />

          {/* Lit top edge, grounded bottom edge. Static, and over the image
              rather than under it, because an inset shadow would be covered. */}
          <div aria-hidden className={wellEdge} />

          {state === "out" && (
            <div className="absolute inset-0 flex items-end bg-[var(--paper)]/55 p-4 backdrop-blur-[2px]">
              <StockBadge quantity={0} />
            </div>
          )}

          {state !== "out" && product.flag === "new" && (
            <span className="absolute left-4 top-4 rounded-inner bg-[var(--highlight-soft)] px-2.5 py-1 text-[11px] font-medium tracking-[0.06em] text-[var(--highlight)] ring-1 ring-[var(--highlight-line)] shadow-[var(--sheen-soft)]">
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
          {/* On sale, both the price and the was-price go carnelian. Value is
              the one thing on this card that is not an action. */}
          <p
            className={cx(
              "tnum shrink-0 text-right text-[15px]",
              onSale ? "text-[var(--highlight)]" : "text-[var(--ink)]",
            )}
          >
            {price(product.price)}
            {onSale && (
              <span className="ml-2 text-[13px] text-[var(--highlight)] line-through">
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
                "relative h-5 w-5 rounded-full ring-1 ring-[var(--line-strong)]",
                "shadow-[var(--sheen-soft)] hover:ring-[var(--ink-3)]",
                soldOut && "opacity-40",
              )}
              style={{ background: c.hex }}
            >
              {/* The selection ring is its own layer so it can spring in on a
                  transform instead of a ring width fading up from nothing. */}
              <span
                aria-hidden
                className={cx(
                  "absolute -inset-[3px] rounded-full ring-1 ring-[var(--accent)]",
                  "transition-[transform,opacity] duration-[420ms]",
                  i === active
                    ? "scale-100 opacity-100 ease-[var(--ease-settle)]"
                    : "scale-[0.7] opacity-0 ease-[var(--ease-spring)]",
                )}
              />
            </button>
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
