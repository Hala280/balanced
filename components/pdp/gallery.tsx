"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import type { Colorway } from "@/lib/types";
import { cx } from "@/lib/format";
import { ProductMedia } from "@/components/product-media";

/**
 * The shots for one colourway, scrolled horizontally in the order they were
 * supplied. Snap points do the paging, so a trackpad swipe, a drag and the
 * arrows all land on the same frames.
 *
 * A colourway still waiting on photography falls through to ProductMedia,
 * which renders the designed colour plate at the same footprint.
 */
export function Gallery({ colorway, name }: { colorway: Colorway; name: string }) {
  const images = colorway.images ?? [];
  const railRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  // A new colourway is a new set of shots: start it at the first frame.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollTo({ left: 0, behavior: "auto" });
    setIndex(0);
  }, [colorway.name]);

  const onScroll = useCallback(() => {
    const rail = railRef.current;
    if (!rail || rail.clientWidth === 0) return;
    setIndex(Math.round(rail.scrollLeft / rail.clientWidth));
  }, []);

  const goTo = useCallback((i: number) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollTo({ left: i * rail.clientWidth, behavior: "smooth" });
  }, []);

  const frame =
    "relative aspect-[4/5] overflow-hidden rounded-surface bg-[var(--surface-sunk)]";

  if (images.length === 0) {
    return (
      <div className="group rounded-bezel bg-[var(--surface)]/50 p-1.5 ring-1 ring-[var(--line)]">
        <div className={frame}>
          <ProductMedia
            colorway={colorway}
            name={name}
            sizes="(min-width:768px) 58vw, 100vw"
            priority
          />
        </div>
      </div>
    );
  }

  const last = images.length - 1;

  return (
    <div className="rounded-bezel bg-[var(--surface)]/50 p-1.5 ring-1 ring-[var(--line)]">
      <div className={cx(frame, "group/rail")}>
        <ul
          ref={railRef}
          onScroll={onScroll}
          aria-label={`${name} in ${colorway.name}, ${images.length} photographs`}
          className="no-scrollbar flex h-full w-full snap-x snap-mandatory overflow-x-auto scroll-smooth"
        >
          {images.map((src, i) => (
            <li
              key={src}
              className="relative h-full w-full shrink-0 snap-center"
              aria-label={`Image ${i + 1} of ${images.length}`}
            >
              <Image
                src={src}
                alt={i === 0 ? `${name} in ${colorway.name}` : ""}
                fill
                sizes="(min-width:768px) 58vw, 100vw"
                priority={i === 0}
                className="object-cover"
              />
            </li>
          ))}
        </ul>

        {/* Arrows: pointer only. Touch has the swipe, keyboard has the dots. */}
        {images.length > 1 && (
          <div className="pointer-events-none absolute inset-x-3 top-1/2 hidden -translate-y-1/2 justify-between md:flex">
            <Arrow
              side="left"
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
              label="Previous photograph"
            />
            <Arrow
              side="right"
              disabled={index === last}
              onClick={() => goTo(index + 1)}
              label="Next photograph"
            />
          </div>
        )}

        {/* Position, so the second and third shots are visibly there to find. */}
        {images.length > 1 && (
          <div className="absolute inset-x-0 bottom-3 flex justify-center">
            <div className="flex items-center gap-1.5 rounded-full bg-[var(--surface)]/80 px-2.5 py-1.5 ring-1 ring-[var(--line)] backdrop-blur-[2px]">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show photograph ${i + 1}`}
                  aria-current={i === index}
                  className={cx(
                    "h-1.5 rounded-full transition-all duration-400",
                    "ease-[cubic-bezier(0.32,0.72,0,1)]",
                    i === index
                      ? "w-5 bg-[var(--ink)]"
                      : "w-1.5 bg-[var(--line-strong)] hover:bg-[var(--ink-3)]",
                  )}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Arrow({
  side,
  disabled,
  onClick,
  label,
}: {
  side: "left" | "right";
  disabled: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cx(
        "pointer-events-auto grid h-9 w-9 place-items-center rounded-full",
        "bg-[var(--surface)]/85 text-[var(--ink)] ring-1 ring-[var(--line)] backdrop-blur-[2px]",
        "opacity-0 transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)]",
        "group-hover/rail:opacity-100 focus-visible:opacity-100",
        "hover:bg-[var(--surface)] hover:ring-[var(--line-strong)]",
        disabled && "invisible",
      )}
    >
      {side === "left" ? (
        <CaretLeft size={15} weight="light" />
      ) : (
        <CaretRight size={15} weight="light" />
      )}
    </button>
  );
}
