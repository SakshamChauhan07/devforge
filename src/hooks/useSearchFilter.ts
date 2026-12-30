import { useMemo } from 'react';

export function useSearchFilter<T>(
  items: T[],
  query: string,
  getText: (item: T) => string,
): T[] {
  return useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return items;
    const tokens = normalized.split(/\s+/);
    return items.filter((item) => {
      const haystack = getText(item).toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });
  }, [items, query, getText]);
}
