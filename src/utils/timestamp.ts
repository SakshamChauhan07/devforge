export interface TimestampResult {
  valid: boolean;
  unixSeconds?: number;
  unixMillis?: number;
  iso?: string;
  utc?: string;
  local?: string;
  relative?: string;
  error?: string;
}

export function formatRelativeTime(targetMs: number, nowMs = Date.now()): string {
  const diffSec = Math.round((targetMs - nowMs) / 1000);
  const abs = Math.abs(diffSec);
  const suffix = diffSec >= 0 ? 'from now' : 'ago';

  if (abs < 5) return 'just now';
  if (abs < 60) return `${abs}s ${suffix}`;
  if (abs < 3600) return `${Math.round(abs / 60)}m ${suffix}`;
  if (abs < 86400) return `${Math.round(abs / 3600)}h ${suffix}`;
  return `${Math.round(abs / 86400)}d ${suffix}`;
}

export function parseTimestamp(input: string, nowMs = Date.now()): TimestampResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, error: 'Enter a Unix timestamp (s or ms) or ISO date string.' };
  }

  let date: Date;
  if (/^-?\d+$/.test(trimmed)) {
    const num = Number(trimmed);
    const ms = Math.abs(num) >= 1e12 ? num : num * 1000;
    date = new Date(ms);
  } else {
    date = new Date(trimmed);
  }

  if (Number.isNaN(date.getTime())) {
    return { valid: false, error: 'Unrecognized timestamp or date format.' };
  }

  return {
    valid: true,
    unixSeconds: Math.floor(date.getTime() / 1000),
    unixMillis: date.getTime(),
    iso: date.toISOString(),
    utc: date.toUTCString(),
    local: date.toLocaleString(),
    relative: formatRelativeTime(date.getTime(), nowMs),
  };
}
