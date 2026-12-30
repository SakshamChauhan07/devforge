import { describe, expect, it } from 'vitest';
import { formatHashOutput } from './hash';

describe('hash utilities', () => {
  it('formats hexadecimal digests to upper or lower case', () => {
    expect(formatHashOutput('abCD12', true)).toBe('ABCD12');
    expect(formatHashOutput('abCD12', false)).toBe('abcd12');
  });
});
