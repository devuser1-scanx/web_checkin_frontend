// Fallback used only for old records or when no timezone is available.
export const FALLBACK_TIMEZONE = "America/Chicago";

// The timezone of the device/browser currently using the app,
// e.g. "America/New_York" or "Asia/Kolkata".
export function getBrowserTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || FALLBACK_TIMEZONE;
  } catch {
    return FALLBACK_TIMEZONE;
  }
}

// Falls back safely if the stored timezone name is missing or not recognised.
function safeZone(timeZone?: string | null): string {
  if (!timeZone) return FALLBACK_TIMEZONE;

  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return timeZone;
  } catch {
    return FALLBACK_TIMEZONE;
  }
}

// Formats a UTC timestamp in the given timezone and appends the short zone
// name (CST, EST, GMT+5:30, ...) so it is always clear which zone is shown.
export function formatDateTime(
  value?: string | null,
  timeZone?: string | null
) {
  if (!value) return "-";

  return new Intl.DateTimeFormat("en-US", {
    timeZone: safeZone(timeZone),
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZoneName: "short",
  }).format(new Date(value));
}

export function formatDate(value?: string | null, timeZone?: string | null) {
  if (!value) return "-";

  return new Intl.DateTimeFormat("en-US", {
    timeZone: safeZone(timeZone),
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(new Date(value));
}

export function formatMinutes(minutes?: number | null) {
  if (minutes === null || minutes === undefined) return "-";

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  return `${hours}h ${mins}m`;
}

// Live clock in the browser's own timezone.
export function getLocalNow() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: getBrowserTimeZone(),
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZoneName: "short",
  }).format(new Date());
}
