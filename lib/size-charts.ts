import type { SizeCode } from "./types";

export type ChartKind = "upper" | "lower" | "dress";

export interface ChartRow {
  size: SizeCode;
  /** Measurements in centimetres, on the body rather than on the garment. */
  values: number[];
}

export interface SizeChart {
  kind: ChartKind;
  title: string;
  columns: string[];
  rows: ChartRow[];
  /** Shown under the table. Keep it practical. */
  notes: string[];
}

export const SIZE_CHARTS: Record<ChartKind, SizeChart> = {
  upper: {
    kind: "upper",
    title: "Tops",
    columns: ["Chest", "Waist", "Shoulder", "Sleeve"],
    rows: [
      { size: "S", values: [88, 74, 41, 60] },
      { size: "M", values: [96, 82, 43, 61.5] },
      { size: "L", values: [104, 90, 45, 63] },
      { size: "XL", values: [112, 98, 47, 64.5] },
    ],
    notes: [
      "Measured on the body, not the garment. Add room for the fit noted on each style.",
      "Between two sizes? Size up for the boxy and relaxed cuts, size down for the ribbed knits.",
    ],
  },
  lower: {
    kind: "lower",
    title: "Jeans",
    columns: ["Waist", "Hip", "Inseam", "Thigh"],
    rows: [
      { size: "S", values: [74, 92, 78, 55] },
      { size: "M", values: [82, 100, 79, 58] },
      { size: "L", values: [90, 108, 80, 61] },
      { size: "XL", values: [98, 116, 81, 64] },
    ],
    notes: [
      "Rigid denim relaxes about one centimetre at the waist after a first wear.",
      "Inseam is listed on each style.",
    ],
  },
  dress: {
    kind: "dress",
    title: "Dresses",
    columns: ["Bust", "Waist", "Hip", "Length"],
    rows: [
      { size: "S", values: [88, 72, 94, 118] },
      { size: "M", values: [96, 80, 102, 120] },
      { size: "L", values: [104, 88, 110, 122] },
      { size: "XL", values: [112, 96, 118, 124] },
    ],
    notes: [
      "Length runs from the highest shoulder point to the hem.",
      "Slip shapes are cut on the bias and give roughly two centimetres through the hip.",
    ],
  },
};

export function toInches(cm: number): number {
  return Math.round((cm / 2.54) * 10) / 10;
}
