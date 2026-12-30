import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns initial value and persists updates to localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test:count', 1));
    expect(result.current[0]).toBe(1);

    act(() => {
      result.current[1]((prev) => prev + 4);
    });

    expect(result.current[0]).toBe(5);
    expect(window.localStorage.getItem('test:count')).toBe('5');
  });

  it('falls back safely when stored JSON is corrupted', () => {
    window.localStorage.setItem('test:bad', '{invalid');
    const { result } = renderHook(() => useLocalStorage('test:bad', 'fallback'));
    expect(result.current[0]).toBe('fallback');
  });
});
