function toPascalCase(raw: string): string {
  const cleaned = raw
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
  if (!cleaned) return 'GeneratedType';
  return /^\d/.test(cleaned) ? `Type${cleaned}` : cleaned;
}

function formatKey(key: string): string {
  return /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
}

export interface JsonToTsResult {
  code: string;
  error?: string;
}

export function jsonToTypeScript(
  raw: string,
  rootName = 'RootObject',
  options: { exportTypes?: boolean; readonlyProps?: boolean } = {},
): JsonToTsResult {
  const trimmed = raw.trim();
  if (!trimmed) return { code: '' };

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    return { code: '', error: err instanceof Error ? err.message : 'Invalid JSON' };
  }

  const declarations: string[] = [];
  const usedNames = new Set<string>();
  const prefix = options.exportTypes !== false ? 'export ' : '';
  const readonlyPrefix = options.readonlyProps ? 'readonly ' : '';

  const reserveName = (hint: string): string => {
    const base = toPascalCase(hint);
    let candidate = base;
    let index = 2;
    while (usedNames.has(candidate)) {
      candidate = `${base}${index}`;
      index += 1;
    }
    usedNames.add(candidate);
    return candidate;
  };

  const inferType = (value: unknown, hint: string): string => {
    if (value === null) return 'null';
    if (typeof value === 'string') return 'string';
    if (typeof value === 'number') return 'number';
    if (typeof value === 'boolean') return 'boolean';

    if (Array.isArray(value)) {
      if (value.length === 0) return 'unknown[]';
      const itemTypes = Array.from(new Set(value.map((item) => inferType(item, `${hint}Item`))));
      const union = itemTypes.length === 1 ? itemTypes[0] : `(${itemTypes.join(' | ')})`;
      return `${union}[]`;
    }

    if (typeof value === 'object') {
      const interfaceName = reserveName(hint);
      const entries = Object.entries(value as Record<string, unknown>);
      if (entries.length === 0) {
        declarations.push(`${prefix}interface ${interfaceName} {}`);
        return interfaceName;
      }
      const lines = entries.map(([key, propValue]) => {
        const propType = inferType(propValue, `${interfaceName}${toPascalCase(key)}`);
        return `  ${readonlyPrefix}${formatKey(key)}: ${propType};`;
      });
      declarations.push(`${prefix}interface ${interfaceName} {\n${lines.join('\n')}\n}`);
      return interfaceName;
    }

    return 'unknown';
  };

  const rootType = inferType(parsed, rootName || 'RootObject');
  if (declarations.length === 0 || Array.isArray(parsed) || typeof parsed !== 'object' || parsed === null) {
    declarations.push(`${prefix}type ${reserveName(rootName || 'RootObject')} = ${rootType};`);
  }

  return { code: declarations.reverse().join('\n\n') };
}
