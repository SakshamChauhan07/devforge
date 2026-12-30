import { describe, expect, it } from 'vitest';
import { estimatePasswordStrength, generatePassword, getCharsetPool } from './password';

describe('password utilities', () => {
  it('generates passwords matching requested length and charset', () => {
    const opts = { length: 24, uppercase: true, lowercase: false, numbers: true, symbols: false };
    const password = generatePassword(opts);
    expect(password).toHaveLength(24);
    expect(password).toMatch(/^[A-Z0-9]+$/);
  });

  it('returns empty string when all charsets are disabled', () => {
    const opts = { length: 12, uppercase: false, lowercase: false, numbers: false, symbols: false };
    expect(getCharsetPool(opts)).toBe('');
    expect(generatePassword(opts)).toBe('');
    expect(estimatePasswordStrength(opts).label).toBe('Weak');
  });

  it('rates long mixed passwords as Very strong', () => {
    const strength = estimatePasswordStrength({
      length: 20,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
    });
    expect(strength.label).toBe('Very strong');
    expect(strength.entropyBits).toBeGreaterThan(96);
  });
});
