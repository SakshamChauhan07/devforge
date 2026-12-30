import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useSearchFilter } from './useSearchFilter';

describe('useSearchFilter', () => {
  const sample = [
    { name: 'JSON Formatter', desc: 'pretty print json' },
    { name: 'JWT Decoder', desc: 'inspect token claims' },
    { name: 'Color Converter', desc: 'hex rgb contrast' },
  ];

  it('matches all tokens case-insensitively', () => {
    const { result } = renderHook(() =>
      useSearchFilter(sample, 'pretty json', (item) => `${item.name} ${item.desc}`),
    );
    expect(result.current).toHaveLength(1);
    expect(result.current[0].name).toBe('JSON Formatter');
  });

  it('returns all items when query is empty', () => {
    const { result } = renderHook(() => useSearchFilter(sample, '   ', (item) => item.name));
    expect(result.current).toHaveLength(3);
  });
});
