#!/usr/bin/env node
/**
 * WCAG contrast gate for the Balanced token set.
 *
 * Reads the tokens straight out of app/globals.css rather than repeating them,
 * so the script cannot drift from the stylesheet it is supposed to guard.
 * Run it with `node scripts/check-contrast.mjs`. It exits non-zero on any
 * gated failure.
 *
 * The palette is a single light scheme by design: `color-scheme: light` in
 * globals.css locks that in, and there is no dark block to check. If a dark
 * scheme is ever added, push its selector into SCHEMES and every pair below
 * is re-run against it with no other change to this file.
 *
 * Three sections, because they are three different obligations:
 *
 *   TEXT         SC 1.4.3. Ink on a field. 4.5 for body, 3.0 for large.
 *   STATE        SC 1.4.11. A non-text boundary that is the only visual
 *                carrier of a state. 3.0.
 *   DECORATIVE   Reported with its real ratio and not gated, because the
 *                state it sits on is also carried in words or by a fill that
 *                is itself checked above. Each entry names what carries it.
 *                This is the 1.4.11 exception, not a lowered bar.
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(resolve(here, "..", "app", "globals.css"), "utf8");

/* ------------------------------ colour maths ----------------------------- */

function channels(hex) {
  const h = hex.replace("#", "").trim();
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}

function linear(c) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function luminanceOf(rgb) {
  return 0.2126 * linear(rgb[0]) + 0.7152 * linear(rgb[1]) + 0.0722 * linear(rgb[2]);
}

function ratio(fg, bg) {
  const a = luminanceOf(channels(fg));
  const b = luminanceOf(channels(bg));
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

/** Flatten a translucent ink over an opaque field, the way a browser would. */
function composite(base, ink, alpha) {
  const b = channels(base);
  const i = channels(ink);
  return (
    "#" +
    b
      .map((v, k) => Math.round(v * (1 - alpha) + i[k] * alpha).toString(16).padStart(2, "0"))
      .join("")
  );
}

/* --------------------------- tokens from the css ------------------------- */

/** Pulls every `--name: #rrggbb;` out of the block that `selector` opens. */
function readTokens(selector) {
  const start = css.indexOf(selector);
  if (start === -1) return null;
  const from = css.indexOf("{", start);
  let depth = 0;
  let end = from;
  for (let i = from; i < css.length; i += 1) {
    if (css[i] === "{") depth += 1;
    if (css[i] === "}") {
      depth -= 1;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }
  const out = {};
  for (const m of css.slice(from, end).matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{3,8})\s*;/g)) {
    out[m[1]] = m[2];
  }
  return out;
}

const SCHEMES = [{ name: "light", selector: ":root {" }];

/* -------------------------------- the pairs ------------------------------ */

/** [foreground, background, target, what it is]. NEW arrived with this pass. */
const TEXT = [
  // existing pairings, held here so they cannot regress
  ["ink", "paper", 4.5, "body copy on the page"],
  ["ink", "surface", 4.5, "body copy on a card"],
  ["ink", "paper-2", 4.5, "body copy on the sunk band"],
  ["ink-2", "paper", 4.5, "secondary copy on the page"],
  ["ink-2", "surface", 4.5, "secondary copy on a card"],
  ["ink-2", "surface-sunk", 4.5, "secondary copy in a well"],
  ["ink-3", "paper", 4.5, "tertiary copy on the page"],
  ["ink-3", "surface", 4.5, "tertiary copy on a card"],
  ["ink-3", "surface-sunk", 4.5, "tertiary copy in a well"],
  ["accent", "paper", 4.5, "accent text on the page"],
  ["accent", "surface", 4.5, "accent text on a card"],
  ["accent", "accent-soft", 4.5, "accent text on its own tint"],
  ["on-accent", "accent", 4.5, "button label on the accent fill"],
  ["on-accent", "accent-hover", 4.5, "button label on the accent hover fill"],
  ["paper", "ink", 4.5, "reversed label on ink"],

  // carnelian, new with this pass
  ["highlight", "paper", 4.5, "NEW sale price and delivery gap on the page"],
  ["highlight", "surface", 4.5, "NEW sale price on a card"],
  ["highlight", "paper-2", 4.5, "NEW carnelian text on the sunk band"],
  ["highlight", "surface-sunk", 4.5, "NEW carnelian text in a well"],
  ["highlight", "highlight-soft", 4.5, "NEW low stock badge and New flag"],
  ["highlight-hover", "paper", 4.5, "NEW carnelian hover on the page"],
  ["highlight-hover", "highlight-soft", 4.5, "NEW carnelian hover on its own tint"],
  ["on-highlight", "highlight", 4.5, "NEW label on a carnelian fill"],
  ["on-highlight", "highlight-hover", 4.5, "NEW label on the carnelian hover fill"],
  ["highlight", "highlight-line", 4.5, "NEW carnelian text meeting its own hairline"],
];

/** Non-text boundaries where the colour is the only thing carrying a state. */
const STATE = [
  ["accent", "paper", 3.0, "focus ring on the page"],
  ["accent", "surface", 3.0, "focus ring on a card"],
  ["accent", "paper-2", 3.0, "focus ring on the sunk band"],
  ["accent", "surface", 3.0, "CHANGED selected size chip fill beside an unselected chip"],
  ["accent", "paper", 3.0, "CHANGED selected colour swatch ring against the page"],
  ["highlight", "paper", 3.0, "NEW low stock dot against the page"],
  ["highlight", "highlight-soft", 3.0, "NEW low stock dot inside its own badge"],
];

/** [foreground, background, what it is, what actually carries the meaning]. */
const DECORATIVE = [
  [
    "highlight-line",
    "highlight-soft",
    "NEW low stock and New badge hairline",
    'the badge says "Almost sold out" or "New" in carnelian at 5.72:1 on its own fill',
  ],
  [
    "accent-line",
    "accent-soft",
    "accent hairline on its own tint",
    "the tinted fill and the copy inside it carry the meaning",
  ],
  [
    "line-strong",
    "paper",
    "PRE-EXISTING default field ring and rule",
    "not touched by this pass. A field is identified by its label, its inset " +
      "well and a 4.89:1 focus ring, and the error state swaps this ring for " +
      "carnelian at 6.21:1",
  ],
  [
    "line",
    "surface",
    "PRE-EXISTING card and bezel hairline",
    "not touched by this pass. Cards are separated by elevation and fill",
  ],
];

/**
 * Composited fields. The raised fills are a gradient, not a flat colour, so
 * the check has to run against the lightest pixel of the face rather than
 * against the token underneath it. --face tops out at 8% white, --face-quiet
 * at 70%.
 */
const COMPOSITES = [
  {
    fg: "on-accent",
    over: ["accent", "#ffffff", 0.08],
    target: 4.5,
    what: "NEW primary button label on the lightest pixel of its face",
  },
  {
    fg: "on-accent",
    over: ["accent-hover", "#ffffff", 0.08],
    target: 4.5,
    what: "NEW primary button label on the lightest pixel of its hover face",
  },
  {
    fg: "on-accent",
    over: ["accent", "#ffffff", 0.08],
    target: 4.5,
    what: "NEW selected size chip label on its fill",
  },
  {
    fg: "ink",
    over: ["surface", "#ffffff", 0.7],
    target: 4.5,
    what: "NEW secondary button label on the lightest pixel of its face",
  },
  {
    fg: "ink",
    over: ["paper-2", "#ffffff", 0.7],
    target: 4.5,
    what: "NEW secondary button label on its hover face",
  },
  {
    fg: "ink-2",
    over: ["surface", "#ffffff", 0.7],
    target: 4.5,
    what: "NEW quiet control label on the lightest pixel of a quiet face",
  },
];

/* -------------------------------- the run -------------------------------- */

let failures = 0;
let checked = 0;

function report(ok, value, target, label, detail) {
  const num = value.toFixed(2).padStart(6);
  console.log(`  ${ok ? "PASS" : "FAIL"}  ${num}:1  (needs ${target.toFixed(1)})  ${label}`);
  if (detail) console.log(`        ${detail}`);
}

for (const scheme of SCHEMES) {
  const tokens = readTokens(scheme.selector);
  if (!tokens) {
    console.error(`Could not read the ${scheme.name} token block from globals.css.`);
    process.exit(1);
  }

  console.log(`\n${scheme.name} scheme`);
  console.log("-".repeat(64));

  for (const [fgName, bgName, target, what] of [...TEXT, ...STATE]) {
    const fg = tokens[fgName];
    const bg = tokens[bgName];
    if (!fg || !bg) {
      console.log(`  FAIL   missing token: --${fg ? bgName : fgName}`);
      failures += 1;
      continue;
    }
    const value = ratio(fg, bg);
    const ok = value >= target;
    if (!ok) failures += 1;
    checked += 1;
    report(ok, value, target, `--${fgName} on --${bgName}  ${what}`);
  }

  for (const entry of COMPOSITES) {
    const fg = tokens[entry.fg];
    const [baseName, ink, alpha] = entry.over;
    const base = tokens[baseName];
    if (!fg || !base) {
      console.log(`  FAIL   missing token in composite: ${entry.what}`);
      failures += 1;
      continue;
    }
    const field = composite(base, ink, alpha);
    const value = ratio(fg, field);
    const ok = value >= entry.target;
    if (!ok) failures += 1;
    checked += 1;
    report(
      ok,
      value,
      entry.target,
      `--${entry.fg} on --${baseName} + ${Math.round(alpha * 100)}% white  ${entry.what}`,
      `composited field ${field}`,
    );
  }

  console.log("\n  decorative edges, reported and not gated");
  for (const [fgName, bgName, what, why] of DECORATIVE) {
    const value = ratio(tokens[fgName], tokens[bgName]);
    console.log(
      `  INFO  ${value.toFixed(2).padStart(6)}:1  (not gated)  --${fgName} on --${bgName}  ${what}`,
    );
    console.log(`        carried instead by: ${why}`);
  }
}

console.log("\n" + "-".repeat(64));
if (failures === 0) {
  console.log(`All ${checked} gated pairs pass WCAG AA.`);
  process.exit(0);
}
console.log(`${failures} of ${checked} gated pairs FAIL.`);
process.exit(1);
