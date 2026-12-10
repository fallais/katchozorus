const MS_PER_MINUTE = 60_000;
const MINUTES_PER_DAY = 24 * 60;

export interface PlaytimeParts {
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
}

/** Whole days, hours and minutes played, for the menu's running total. */
export function splitPlaytime(ms: number): PlaytimeParts {
  const total = Math.floor(Math.max(0, ms) / MS_PER_MINUTE);
  return {
    days: Math.floor(total / MINUTES_PER_DAY),
    hours: Math.floor((total % MINUTES_PER_DAY) / 60),
    minutes: total % 60,
  };
}

/** Hours and minutes, the way save screens show time played. */
export function formatPlaytime(ms: number): string {
  const minutes = Math.floor(Math.max(0, ms) / MS_PER_MINUTE);
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
}

export const formatDexNumber = (dexNumber: number): string => String(dexNumber).padStart(3, "0");
