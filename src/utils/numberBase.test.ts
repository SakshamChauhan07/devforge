import { describe, expect, it } from 'vitest';
import { convertNumberBase } from './numberBase';

describe('convertNumberBase', () => {
  it('converts decimal values across binary, octal, and hex', () => {
    const result = convertNumberBase('255', 10);
    expect(result.valid).toBe(true);
    expect(result.binary).toBe('11111111');
    expect(result.octal).toBe('377');
    expect(result.hex).toBe('FF');
  });

  it('supports negative prefixed hex values', () => {
    const result = convertNumberBase('-0xff', 16);
    expect(result.valid).toBe(true);
    expect(result.decimal).toBe('-255');
  });

  it('rejects out-of-base digits', () => {
    expect(convertNumberBase('102', 2).valid).toBe(false);
  });
});
