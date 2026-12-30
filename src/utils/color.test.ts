import { describe, expect, it } from 'vitest';
import { contrastRatio, hexToRgb, normalizeHex, rgbToHex, rgbToHsl, wcagRating } from './color';

describe('color utilities', () => {
  it('normalizes shorthand and full HEX strings', () => {
    expect(normalizeHex('#F0A')).toBe('#ff00aa');
    expect(normalizeHex('6366F1')).toBe('#6366f1');
    expect(normalizeHex('#zzz')).toBeNull();
  });

  it('converts between HEX, RGB, and HSL', () => {
    const rgb = hexToRgb('#ff0000');
    expect(rgb).toEqual({ r: 255, g: 0, b: 0 });
    expect(rgbToHex(rgb!)).toBe('#ff0000');
    expect(rgbToHsl(rgb!)).toEqual({ h: 0, s: 100, l: 50 });
  });

  it('calculates WCAG 21:1 contrast for black and white', () => {
    const ratio = contrastRatio('#000000', '#ffffff');
    expect(ratio).toBe(21);
    expect(wcagRating(ratio!)).toEqual({ aa: true, aaa: true, aaLarge: true });
  });
});
