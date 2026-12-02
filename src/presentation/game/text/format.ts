const MS_PER_MINUTE = 60_000;

/** Hours and minutes, the way save screens show time played. */
export function formatPlaytime(ms: number): string {
  const minutes = Math.floor(Math.max(0, ms) / MS_PER_MINUTE);
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
}

/** Groups thousands with commas, independent of the browser locale. */
export function formatInteger(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export const formatDexNumber = (dexNumber: number): string => String(dexNumber).padStart(3, "0");
