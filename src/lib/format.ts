import readingTime from "reading-time";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * "14 Sep 2026". Day before month, and the month as a word, so no reader
 * misreads it. Spelled out by hand because ICU's en-GB now says "Sept".
 */
export function formatDate(date: Date) {
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/** Whole minutes, never zero. Computed from the raw body, so no render is needed. */
export function minutesRead(body: string | undefined) {
  const minutes = Math.max(1, Math.round(readingTime(body ?? "").minutes));
  return `${minutes} min read`;
}
