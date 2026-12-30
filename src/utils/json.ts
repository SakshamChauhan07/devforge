export interface JsonStats {
  keys: number;
  maxDepth: number;
  byteSize: number;
  type: string;
}

export interface JsonResult {
  valid: boolean;
  formatted: string;
  error?: string;
  stats?: JsonStats;
}

function measureValue(value: unknown, depth = 1): { keys: number; maxDepth: number } {
  if (value === null || typeof value !== 'object') {
    return { keys: 0, maxDepth: Math.max(0, depth - 1) };
  }

  if (Array.isArray(value)) {
    return value.reduce<{ keys: number; maxDepth: number }>(
      (acc, item) => {
        const child = measureValue(item, depth + 1);
        return {
          keys: acc.keys + child.keys,
          maxDepth: Math.max(acc.maxDepth, child.maxDepth),
        };
      },
      { keys: 0, maxDepth: depth },
    );
  }

  const entries = Object.values(value as Record<string, unknown>);
  return entries.reduce<{ keys: number; maxDepth: number }>(
    (acc, item) => {
      const child = measureValue(item, depth + 1);
      return {
        keys: acc.keys + child.keys,
        maxDepth: Math.max(acc.maxDepth, child.maxDepth),
      };
    },
    { keys: entries.length, maxDepth: depth },
  );
}

function sortKeysDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeysDeep);
  if (value !== null && typeof value === 'object') {
    return Object.keys(value as Record<string, unknown>)
      .sort((a, b) => a.localeCompare(b))
      .reduce<Record<string, unknown>>((acc, key) => {
        acc[key] = sortKeysDeep((value as Record<string, unknown>)[key]);
        return acc;
      }, {});
  }
  return value;
}

export function processJson(
  raw: string,
  options: { indent?: number; sortKeys?: boolean; minify?: boolean } = {},
): JsonResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: true, formatted: '' };
  }

  try {
    const parsed: unknown = JSON.parse(trimmed);
    const normalized = options.sortKeys ? sortKeysDeep(parsed) : parsed;
    const indent = options.minify ? undefined : (options.indent ?? 2);
    const formatted = JSON.stringify(normalized, null, indent);
    const metrics = measureValue(parsed);
    const type = Array.isArray(parsed) ? 'array' : parsed === null ? 'null' : typeof parsed;

    return {
      valid: true,
      formatted,
      stats: {
        keys: metrics.keys,
        maxDepth: metrics.maxDepth,
        byteSize: new TextEncoder().encode(formatted).length,
        type,
      },
    };
  } catch (err) {
    return {
      valid: false,
      formatted: '',
      error: err instanceof Error ? err.message : 'Invalid JSON input',
    };
  }
}
