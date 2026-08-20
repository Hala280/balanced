import Image from "next/image";
import { cx } from "@/lib/format";
import { readableInk } from "@/lib/contrast";

/**
 * Editorial image slot.
 *
 * Pass `src` and it renders the photograph. Leave it off and it renders a lit
 * colour field instead, so a slot still waiting on its shoot does not look
 * broken. Only the placeholder carries `data-placeholder`, which is what makes
 * the remaining unshot slots findable in devtools. Every usage on the site is
 * listed in README.md under "Photography slots".
 */
export function Plate({
  tone = "#e4dfd5",
  src,
  alt = "",
  sizes = "100vw",
  priority = false,
  label,
  caption,
  className,
  ratio = "aspect-[4/5]",
}: {
  tone?: string;
  /** Photograph for this slot. Without it the slot renders the colour plate. */
  src?: string;
  /** Left empty when the surrounding link or heading already names the image. */
  alt?: string;
  sizes?: string;
  priority?: boolean;
  label?: string;
  caption?: string;
  className?: string;
  ratio?: string;
}) {
  const ink = readableInk(tone, 4.5);
  const inkQuiet = readableInk(tone, 3.0);

  if (src) {
    return (
      // The tone stays as the backdrop, so the slot holds its colour while the
      // photograph decodes rather than flashing the page background.
      <div
        className={cx("relative overflow-hidden rounded-surface", ratio, className)}
        style={{ background: tone }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />

        {/* Type over a photograph cannot use the solved ink, because the value
            under it is whatever the shot happens to be. A scrim fixes the
            ground, and then plain white clears AA against it. */}
        {(label || caption) && (
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(190deg, rgb(0 0 0 / 0.28) 0%, transparent 34%, transparent 58%, rgb(0 0 0 / 0.46))",
            }}
          />
        )}
        {label && (
          <span className="absolute left-5 top-5 text-[10px] font-medium uppercase tracking-[0.18em] text-white">
            {label}
          </span>
        )}
        {caption && (
          <span className="absolute bottom-5 left-5 right-5 font-[family-name:var(--font-display)] text-[15px] leading-snug tracking-[-0.02em] text-white">
            {caption}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      data-placeholder="editorial-photo"
      className={cx("relative overflow-hidden rounded-surface", ratio, className)}
      style={{ background: tone }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(110% 80% at 18% 4%, rgb(255 255 255 / 0.42), transparent 60%)," +
            "linear-gradient(200deg, transparent 46%, rgb(0 0 0 / 0.16))",
        }}
      />
      {label && (
        <span
          className="absolute left-5 top-5 text-[10px] font-medium uppercase tracking-[0.18em]"
          style={{ color: ink }}
        >
          {label}
        </span>
      )}
      {caption && (
        <span
          className="absolute bottom-5 left-5 right-5 font-[family-name:var(--font-display)] text-[15px] leading-snug tracking-[-0.02em]"
          style={{ color: inkQuiet }}
        >
          {caption}
        </span>
      )}
    </div>
  );
}
