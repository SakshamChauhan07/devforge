import { describe, expect, it } from 'vitest';
import { evaluateRegex } from './regex';

describe('evaluateRegex', () => {
  it('finds all matches, capture groups, and highlight segments', () => {
    const result = evaluateRegex('([a-z]+)@([a-z]+)\\.com', 'gi', 'Mail a@b.com or c@d.com.');
    expect(result.valid).toBe(true);
    expect(result.matches).toHaveLength(2);
    expect(result.matches[0].groups).toEqual(['a', 'b']);
    expect(result.segments.filter((s) => s.isMatch)).toHaveLength(2);
  });

  it('returns an error on invalid regex syntax', () => {
    const result = evaluateRegex('[unclosed', 'g', 'test');
    expect(result.valid).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('handles empty patterns without errors', () => {
    const result = evaluateRegex('', 'g', 'hello');
    expect(result.valid).toBe(true);
    expect(result.matches).toHaveLength(0);
    expect(result.segments).toEqual([{ text: 'hello', isMatch: false }]);
  });
});
