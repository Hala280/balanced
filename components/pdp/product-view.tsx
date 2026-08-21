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
  const [addCount, setAddCount] = useState(0);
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

    setAddCount((n) => n + 1);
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
                        "relative h-20 w-16 overflow-hidden rounded-inner ring-1",
                        "shadow-[var(--sheen-soft)] transition-transform duration-[420ms]",
                        i === colorIndex
                          ? "scale-100 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--paper)] ease-[var(--ease-settle)]"
                          : "scale-[0.96] ring-[var(--line)] ease-[var(--ease-spring)] hover:ring-[var(--line-strong)]",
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

            {/* Value is carnelian, on both numbers. It is the one message in
                this panel that is not something you can press. */}
            <div className="mt-3 flex items-baseline gap-3">
              <p
                className={cx(
                  "tnum text-[20px]",
                  onSale ? "text-[var(--highlight)]" : "text-[var(--ink)]",
                )}
              >
                {price(product.price)}
              </p>
              {onSale && (
                <p className="tnum text-[15px] text-[var(--highlight)] line-through">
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
                      className="group/sw relative flex h-11 w-11 items-center justify-center rounded-full"
                    >
                      <span
                        className={cx(
                          "h-8 w-8 rounded-full ring-1 ring-[var(--line-strong)]",
                          "shadow-[var(--sheen-soft)] group-hover/sw:ring-[var(--ink-3)]",
                          out && "opacity-40",
                        )}
                        style={{ background: c.hex }}
                      />
                      {/* Selection is a transform, not a fade. A ring that
                          grows into place reads as a choice landing. */}
                      <span
                        aria-hidden
                        className={cx(
                          "absolute h-[38px] w-[38px] rounded-full ring-1 ring-[var(--accent)]",
                          "transition-[transform,opacity] duration-[420ms]",
                          i === colorIndex
                            ? "scale-100 opacity-100 ease-[var(--ease-settle)]"
                            : "scale-[0.72] opacity-0 ease-[var(--ease-spring)]",
                        )}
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
                        "press relative h-12 rounded-full text-[14px] ring-1",
                        out
                          ? "cursor-not-allowed bg-transparent text-[var(--ink-3)] line-through ring-[var(--line)] [--rest-shadow:none] [--lift-shadow:none]"
                          : selected
                            ? "text-[var(--on-accent)] ring-[var(--accent)] [--rest-shadow:var(--shadow-accent)] [--lift-shadow:var(--shadow-accent-lift)]"
                            : "bg-[color:var(--surface)] bg-[image:var(--face-quiet)] text-[var(--ink)] ring-[var(--line)] [--rest-shadow:var(--elev-1)] [--lift-shadow:var(--elev-2)] hover:ring-[var(--line-strong)]",
                      )}
                    >
                      {/* The fill is a layer that scales up into place rather
                          than a background colour crossfading, so choosing a
                          size lands with some weight behind it. */}
                      <span
                        aria-hidden
                        className={cx(
                          "absolute inset-0 rounded-full bg-[color:var(--accent)] bg-[image:var(--face)]",
                          "shadow-[var(--sheen-fill)] transition-[transform,opacity] duration-[420ms]",
                          selected
                            ? "scale-100 opacity-100 ease-[var(--ease-settle)]"
                            : "scale-[0.82] opacity-0 ease-[var(--ease-spring)]",
                        )}
                      />
                      <span className="relative">{s}</span>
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
                className={cx(
                  btn.base,
                  btn.primary,
                  btn.lg,
                  "w-full pr-2",
                  status === "added" && "confirm-settle",
                )}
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
                    // Keyed so the mark replays on every add, not only the
                    // first. The button dips and settles underneath it.
                    <Check key={addCount} size={15} weight="light" className="confirm-mark" />
                  ) : (
                    <ArrowRight size={15} weight="light" />
                  )}
                </span>
              </button>

              {error && (
                <p role="alert" className="mt-2.5 text-[13px] text-[var(--highlight)]">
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
