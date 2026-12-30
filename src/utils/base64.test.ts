import { describe, expect, it } from 'vitest';
import { decodeBase64, encodeBase64 } from './base64';

describe('base64 utilities', () => {
  it('round-trips ASCII and UTF-8 emoji text', () => {
    const source = 'Hello, DevForge 🚀!';
    const encoded = encodeBase64(source);
    expect(encoded.error).toBeUndefined();
    const decoded = decodeBase64(encoded.output);
    expect(decoded.output).toBe(source);
  });

  it('supports URL-safe encoding without padding', () => {
    const encoded = encodeBase64('subjects?_d=1>>>', true);
    expect(encoded.output).not.toMatch(/[+/=]/);
    expect(decodeBase64(encoded.output).output).toBe('subjects?_d=1>>>');
  });

  it('reports error on invalid Base64 length', () => {
    expect(decodeBase64('abcde').error).toBeTruthy();
  });
});
