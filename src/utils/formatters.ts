const INR_FORMATTER = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/**
 * Formats a numeric INR value using the Indian numbering system (e.g., ₹1,50,00,000).
 */
export function formatINR(amount: number | null, rawFallback?: string): string {
  if (amount === null || !Number.isFinite(amount)) {
    return rawFallback && rawFallback.trim() ? rawFallback.trim() : 'Not recorded';
  }
  return `₹${INR_FORMATTER.format(amount)}`;
}

/**
 * Formats a YYYY-MM-DD date string into a readable corporate format (e.g., 22 Jul 2023).
 * Falls back to the raw string if the date is invalid.
 */
export function formatDate(isoDate: string): string {
  const trimmed = isoDate.trim();
  if (!trimmed) return 'Not recorded';

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      const probe = new Date(Date.UTC(year, month - 1, day));
      if (
        probe.getUTCFullYear() === year &&
        probe.getUTCMonth() === month - 1 &&
        probe.getUTCDate() === day
      ) {
        return `${String(day).padStart(2, '0')} ${MONTH_NAMES[month - 1]} ${year}`;
      }
    }
  }

  const parsed = Date.parse(trimmed);
  if (!Number.isNaN(parsed)) {
    const d = new Date(parsed);
    return `${String(d.getUTCDate()).padStart(2, '0')} ${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  }

  return trimmed;
}

/**
 * Parses an ISO date string into a UTC timestamp, returning null if invalid.
 */
export function parseDateTimestamp(isoDate: string): number | null {
  const trimmed = isoDate.trim();
  if (!trimmed) return null;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const probe = new Date(Date.UTC(year, month - 1, day));
    if (
      probe.getUTCFullYear() === year &&
      probe.getUTCMonth() === month - 1 &&
      probe.getUTCDate() === day
    ) {
      return probe.getTime();
    }
    return null;
  }

  const parsed = Date.parse(trimmed);
  return Number.isNaN(parsed) ? null : parsed;
}

/** Lowercases, trims, and collapses internal whitespace. */
export function normalizeText(text: string): string {
  return text.toLowerCase().trim().replace(/\s+/g, ' ');
}

/** Strips all non-alphanumeric characters and lowercases. */
export function normalizeAlphanumeric(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]/g, '');
}
