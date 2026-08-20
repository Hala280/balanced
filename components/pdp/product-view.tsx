"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Check, Ruler } from "@phosphor-icons/react";
import type { Product, SizeCode } from "@/lib/types";
import { SIZE_RUN, colorwayTotal, coverImage, stockState } from "@/lib/types";
import type { ChartKind } from "@/lib/size-charts";
import { cx, price } from "@/lib/format";
import { DELIVERY, RETURNS } from "@/lib/policies";
import { btn, btnIcon, display } from "@/lib/ui";
import { StockBadge } from "@/components/stock-badge";
import { useCart } from "@/components/cart/cart-provider";
import { Gallery } from "./gallery";
import { SizeChartDialog } from "./size-chart-dialog";

type Status = "idle" | "adding" | "added";

export function ProductView({ product, chart }: { product: Product; chart: ChartKind }) {
  const [colorIndex, setColorIndex] = useState(() =>
    Math.max(0, product.colorways.findIndex((c) => colorwayTotal(c) > 0)),
  );
  const [size, setSize] = useState<SizeCode | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [chartOpen, setChartOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { add } = useCart();

  const colorway = product.colorways[colorIndex];
  const colorUnits = colorwayTotal(colorway);
  const sizeUnits = size ? (colorway.stock[size] ?? 0) : null;
  const canAdd = size !== null && (sizeUnits ?? 0) > 0;
  const onSale = typeof product.compareAtPrice === "number";

  async function onAdd() {
    if (!size) {
      setError("Pick a size first.");
      return;
    }
    if ((sizeUnits ?? 0) <= 0) {
      setError("That size is sold out in this colour.");
      return;
    }

    setError(null);
    setStatus("adding");
    await new Promise((r) => setTimeout(r, 450));

    add({
      slug: product.slug,
      name: product.name,
      color: colorway.name,
      hex: colorway.hex,
      size,
      price: product.price,
      image: coverImage(colorway),
      qty: 1,
      max: sizeUnits ?? 1,
    });

    setStatus("added");
    setTimeout(() => setStatus("idle"), 2200);
  }

  return (
    <>
      <div className="grid gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
        {/* Gallery */}
        <div className="md:col-span-7">
          <Gallery colorway={colorway} name={product.name} />

          {product.colorways.length > 1 && (
            <ul className="mt-3 flex gap-3">
              {product.colorways.map((c, i) => {
                const thumb = coverImage(c);
                return (
                  <li key={c.name}>
                    <button
                      type="button"
                      onClick={() => {
                        setColorIndex(i);
                        setError(null);
                      }}
                      aria-label={`View ${c.name}`}
                      aria-pressed={i === colorIndex}
                      className={cx(
                        "relative h-20 w-16 overflow-hidden rounded-inner ring-1 transition-all duration-400",
                        "ease-[cubic-bezier(0.32,0.72,0,1)]",
                        i === colorIndex
                          ? "ring-[var(--ink)] ring-offset-2 ring-offset-[var(--paper)]"
                          : "ring-[var(--line)] hover:ring-[var(--line-strong)]",
                        colorwayTotal(c) === 0 && "opacity-45",
                      )}
                      style={{ background: c.hex }}
                    >
                      {thumb && (
                        <Image
                          src={thumb}
                          alt=""
                          aria-hidden
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Buy panel */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <h1 className={cx(display, "text-[clamp(1.9rem,3.6vw,2.6rem)] text-[var(--ink)]")}>
              {product.name}
            </h1>

            <div className="mt-3 flex items-baseline gap-3">
              <p className="tnum text-[20px] text-[var(--ink)]">{price(product.price)}</p>
              {onSale && (
                <p className="tnum text-[15px] text-[var(--ink-3)] line-through">
                  {price(product.compareAtPrice!)}
                </p>
              )}
            </div>

            <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-[var(--ink-2)]">
              {product.description}
            </p>

            {/* Colour */}
            <div className="mt-8">
              <div className="flex items-baseline justify-between">
                <h2 className="text-[13px] font-medium text-[var(--ink)]">
                  Colour, <span className="font-normal text-[var(--ink-2)]">{colorway.name}</span>
                </h2>
                <StockBadge quantity={colorUnits} />
              </div>
              {/* 32px swatch in a 44px button. Picking a colourway is the most
                  used control on this page, so it gets a full thumb target. */}
              <div className="-mx-1.5 mt-1.5 flex flex-wrap">
                {product.colorways.map((c, i) => {
                  const out = colorwayTotal(c) === 0;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => {
                        setColorIndex(i);
                        setError(null);
                      }}
                      aria-label={`${c.name}${out ? ", sold out" : ""}`}
                      aria-pressed={i === colorIndex}
                      className="flex h-11 w-11 items-center justify-center rounded-full"
                    >
                      <span
                        className={cx(
                          "h-8 w-8 rounded-full ring-1 transition-all duration-300",
                          "ease-[cubic-bezier(0.32,0.72,0,1)]",
                          i === colorIndex
                            ? "ring-[var(--ink)] ring-offset-2 ring-offset-[var(--paper)]"
                            : "ring-[var(--line-strong)] hover:ring-[var(--ink-3)]",
                          out && "opacity-40",
                        )}
                        style={{ background: c.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size */}
            <div className="mt-7">
              <div className="flex items-baseline justify-between">
                <h2 className="text-[13px] font-medium text-[var(--ink)]">Size</h2>
                <button
                  type="button"
                  onClick={() => setChartOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[13px] text-[var(--ink-2)] underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:decoration-[var(--ink)]"
                >
                  <Ruler size={15} weight="light" />
                  Size guide
                </button>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2">
                {SIZE_RUN.map((s) => {
                  const units = colorway.stock[s] ?? 0;
                  const out = units <= 0;
                  const selected = size === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      disabled={out}
                      onClick={() => {
                        setSize(s);
                        setError(null);
                      }}
                      aria-pressed={selected}
                      className={cx(
                        "relative h-12 rounded-full text-[14px] ring-1 transition-all duration-400",
                        "ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]",
                        selected
                          ? "bg-[var(--ink)] text-[var(--paper)] ring-[var(--ink)]"
                          : "bg-[var(--surface)] text-[var(--ink)] ring-[var(--line)] hover:ring-[var(--line-strong)]",
                        out &&
                          "cursor-not-allowed bg-transparent text-[var(--ink-3)] line-through ring-[var(--line)] hover:ring-[var(--line)]",
                      )}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 min-h-[22px]">
                {size !== null && stockState(sizeUnits ?? 0) === "low" && (
                  <StockBadge quantity={sizeUnits ?? 0} showCount />
                )}
                {size !== null && (sizeUnits ?? 0) <= 0 && (
                  <p className="text-[13px] text-[var(--ink-2)]">
                    Sold out in {colorway.name}. Try another colour.
                  </p>
                )}
                {size === null && colorUnits > 0 && (
                  <p className="text-[13px] text-[var(--ink-3)]">{product.fit}</p>
                )}
              </div>
            </div>

            {/* Add to cart */}
            <div className="mt-5">
              <button
                type="button"
                onClick={onAdd}
                disabled={colorUnits === 0 || status === "adding"}
                className={cx(btn.base, btn.primary, btn.lg, "w-full pr-2")}
              >
                {colorUnits === 0
                  ? "Sold out"
                  : status === "adding"
                    ? "Adding"
                    : status === "added"
                      ? "Added to bag"
                      : "Add to bag"}
                <span className={btnIcon}>
                  {status === "added" ? (
                    <Check size={15} weight="light" />
                  ) : (
                    <ArrowRight size={15} weight="light" />
                  )}
                </span>
              </button>

              {error && (
                <p role="alert" className="mt-2.5 text-[13px] text-[var(--accent)]">
                  {error}
                </p>
              )}

              {colorUnits === 0 && (
                <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--ink-2)]">
                  This colour has sold through. The other colourways are still running, and
                  restocks land roughly every six weeks.
                </p>
              )}

              {!canAdd && colorUnits > 0 && !error && (
                <p className="mt-2.5 text-[13px] text-[var(--ink-3)]">
                  Free delivery over {price(DELIVERY.freeShippingThreshold)}. Exchanges open
                  for {RETURNS.windowDays} days.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <SizeChartDialog kind={chart} open={chartOpen} onClose={() => setChartOpen(false)} />
    </>
  );
}
