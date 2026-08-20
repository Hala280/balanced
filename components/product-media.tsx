import Image from "next/image";
import type { Colorway } from "@/lib/types";
import { coverImage, hoverImage } from "@/lib/types";
import { cx } from "@/lib/format";
import { readableInk } from "@/lib/contrast";

/**
 * Renders real photography when a colourway has `images`, and a designed
 * colour plate when it does not. Styles still waiting on a shoot fall back
 * to the plate on their own, so the grid never looks broken.
 */
export function ProductMedia({
  colorway,
  name,
  sizes,
  priority = false,
  className,
}: {
  colorway: Colorway;
  name: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  // Solved per colourway: 4.5 for the small label, 3.0 for the large name.
  const ink = readableInk(colorway.hex, 4.5);
  const inkQuiet = readableInk(colorway.hex, 3.0);

  const cover = coverImage(colorway);
  const hover = hoverImage(colorway);

  if (cover) {
    return (
      <div className={cx("relative h-full w-full", className)}>
        <Image
          src={cover}
          alt={`${name} in ${colorway.name}`}
          fill
          sizes={sizes}
          priority={priority}
          className={cx(
            "object-cover transition-[transform,opacity] duration-[900ms]",
            "ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform",
            "group-hover:scale-[1.06]",
            hover && "group-hover:opacity-0",
          )}
        />
        {hover && (
          <Image
            src={hover}
            alt=""
            aria-hidden
            fill
            sizes={sizes}
            className={cx(
              "object-cover opacity-0 transition-[transform,opacity] duration-[900ms]",
              "ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform",
              "group-hover:scale-[1.06] group-hover:opacity-100",
            )}
          />
        )}
      </div>
    );
  }

  return (
    <div
      data-placeholder="product-photo"
      className={cx(
        "relative h-full w-full transition-transform duration-[900ms]",
        "ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform group-hover:scale-[1.06]",
        className,
      )}
      style={{ background: colorway.hex }}
    >
      {/* Sheen, so a flat colour field still reads as a surface with light on it. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 22% 6%, rgb(255 255 255 / 0.4), transparent 58%)," +
            "linear-gradient(196deg, transparent 42%, rgb(0 0 0 / 0.14))",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center px-8">
        <span
          className="font-[family-name:var(--font-display)] text-center text-[clamp(1rem,2.2vw,1.6rem)] leading-[1.1] tracking-[-0.02em]"
          style={{ color: inkQuiet }}
        >
          {name}
        </span>
      </div>
      <span
        className="absolute bottom-4 left-4 text-[10px] font-medium uppercase tracking-[0.18em]"
        style={{ color: ink }}
      >
        {colorway.name}
      </span>
    </div>
  );
}
