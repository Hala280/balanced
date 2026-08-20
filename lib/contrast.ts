/* Text on a colour field is the one place a fashion catalogue reliably breaks
   accessibility: a fixed opacity that looks fine on bone is unreadable on sage.
   These helpers pick the ink per colour instead, so any colourway added later
   stays legible without anyone checking it by hand. */

function channels(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as [number, number, number];
}

function linear(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function luminance(hex: string): number {
  const [r, g, b] = channels(hex);
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

function ratioOf(aL: number, bL: number): number {
  const [hi, lo] = aL > bL ? [aL, bL] : [bL, aL];
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * Lowest opacity of black or white that still clears `target` against `bg`.
 * Returns an rgb() string ready for a style attribute. Falls back to full
 * opacity when even a solid ink cannot reach the target.
 */
export function readableInk(bg: string, target: number): string {
  const base = channels(bg);
  const bgL = luminance(bg);

  const blackHeadroom = (bgL + 0.05) / 0.05;
  const whiteHeadroom = 1.05 / (bgL + 0.05);
  const ink = blackHeadroom >= whiteHeadroom ? 0 : 255;

  const contrastAt = (alpha: number) => {
    const mixed = base.map((v) => v * (1 - alpha) + ink * alpha) as [number, number, number];
    const mixedL =
      0.2126 * linear(mixed[0]) + 0.7152 * linear(mixed[1]) + 0.0722 * linear(mixed[2]);
    return ratioOf(mixedL, bgL);
  };

  if (contrastAt(1) < target) {
    return ink === 0 ? "rgb(0 0 0)" : "rgb(255 255 255)";
  }

  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 20; i += 1) {
    const mid = (lo + hi) / 2;
    if (contrastAt(mid) >= target) hi = mid;
    else lo = mid;
  }

  // Small margin so rounding in the browser cannot push it back under target.
  const alpha = Math.min(1, hi + 0.03);
  return ink === 0 ? `rgb(0 0 0 / ${alpha.toFixed(3)})` : `rgb(255 255 255 / ${alpha.toFixed(3)})`;
}
