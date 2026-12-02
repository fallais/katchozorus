/** Periods of the Paleozoic and Mesozoic, then epochs of the Cenozoic, oldest first. */
export const GEOLOGIC_UNITS = [
  "cambrian",
  "ordovician",
  "silurian",
  "devonian",
  "carboniferous",
  "permian",
  "triassic",
  "jurassic",
  "cretaceous",
  "paleocene",
  "eocene",
  "oligocene",
  "miocene",
  "pliocene",
  "pleistocene",
] as const;
export type GeologicUnit = (typeof GEOLOGIC_UNITS)[number];

export const GEOLOGIC_PARTS = ["early", "middle", "late"] as const;
export type GeologicPart = (typeof GEOLOGIC_PARTS)[number];

/** When a species lived. Ages are in millions of years ago, `fromMa` being the older bound. */
export interface GeologicSpan {
  readonly unit: GeologicUnit;
  readonly part: GeologicPart | null;
  readonly fromMa: number;
  readonly toMa: number;
}

export const isValidSpan = (span: GeologicSpan): boolean =>
  Number.isFinite(span.fromMa) &&
  Number.isFinite(span.toMa) &&
  span.fromMa >= span.toMa &&
  span.toMa >= 0;
