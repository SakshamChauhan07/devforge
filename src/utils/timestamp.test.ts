import { describe, expect, it } from 'vitest';
import { formatRelativeTime, parseTimestamp } from './timestamp';

describe('timestamp utilities', () => {
  it('parses Unix seconds and milliseconds to ISO strings', () => {
    const secResult = parseTimestamp('1735689600', 1735689600 * 1000);
    expect(secResult.valid).toBe(true);
    expect(secResult.iso).toBe('2025-01-01T00:00:00.000Z');

    const msResult = parseTimestamp('1735689600000', 1735689600000);
    expect(msResult.unixSeconds).toBe(1735689600);
  });

  it('formats relative time offsets cleanly', () => {
    expect(formatRelativeTime(1000, 1000)).toBe('just now');
    expect(formatRelativeTime(1000 + 120000, 1000)).toBe('2m from now');
    expect(formatRelativeTime(1000 - 7200000, 1000)).toBe('2h ago');
  });

  it('rejects invalid input', () => {
    expect(parseTimestamp('not-a-date').valid).toBe(false);
  });
});
