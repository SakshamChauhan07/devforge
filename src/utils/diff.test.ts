import { describe, expect, it } from 'vitest';
import { computeLineDiff } from './diff';

describe('computeLineDiff', () => {
  it('computes added, removed, and unchanged lines accurately', () => {
    const summary = computeLineDiff('a\nb\nc', 'a\nx\nc\nd');
    expect(summary.unchanged).toBe(2);
    expect(summary.removed).toBe(1);
    expect(summary.added).toBe(2);
  });

  it('handles identical inputs cleanly', () => {
    const summary = computeLineDiff('one\ntwo', 'one\ntwo');
    expect(summary.added).toBe(0);
    expect(summary.removed).toBe(0);
    expect(summary.unchanged).toBe(2);
  });
});
