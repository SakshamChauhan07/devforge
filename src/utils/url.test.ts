import { describe, expect, it } from 'vitest';
import { buildUrlFromParams, parseUrlDetails } from './url';

describe('url utilities', () => {
  it('parses URL components and query parameters', () => {
    const parsed = parseUrlDetails('https://example.com/docs?q=react&page=2#top');
    expect(parsed.error).toBeUndefined();
    expect(parsed.protocol).toBe('https:');
    expect(parsed.host).toBe('example.com');
    expect(parsed.pathname).toBe('/docs');
    expect(parsed.hash).toBe('#top');
    expect(parsed.params).toEqual([
      { key: 'q', value: 'react' },
      { key: 'page', value: '2' },
    ]);
  });

  it('rebuilds URL with updated parameters', () => {
    const rebuilt = buildUrlFromParams('https://example.com/api', [
      { key: 'lang', value: 'ts' },
      { key: '   ', value: 'ignored' },
    ]);
    expect(rebuilt).toBe('https://example.com/api?lang=ts');
  });

  it('returns error on invalid URLs', () => {
    expect(parseUrlDetails('not a url').error).toBeTruthy();
  });
});
