import { describe, expect, it } from 'vitest';
import { processJson } from './json';

describe('processJson', () => {
  it('formats valid JSON with specified indentation and collects stats', () => {
    const result = processJson('{"b":2,"a":{"c":3}}', { indent: 2 });
    expect(result.valid).toBe(true);
    expect(result.formatted).toContain('\n  "b": 2');
    expect(result.stats?.keys).toBe(3);
    expect(result.stats?.maxDepth).toBe(2);
    expect(result.stats?.type).toBe('object');
  });

  it('sorts object keys recursively when sortKeys is true', () => {
    const result = processJson('{"z":1,"a":{"d":4,"b":2}}', { sortKeys: true, minify: true });
    expect(result.valid).toBe(true);
    expect(result.formatted).toBe('{"a":{"b":2,"d":4},"z":1}');
  });

  it('returns an error for malformed JSON', () => {
    const result = processJson('{bad json}');
    expect(result.valid).toBe(false);
    expect(result.error).toBeTruthy();
  });
});
