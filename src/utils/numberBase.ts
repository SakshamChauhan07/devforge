export type NumberBase = 2 | 8 | 10 | 16;

export interface BaseConversionResult {
  valid: boolean;
  decimal?: string;
  binary?: string;
  octal?: string;
  hex?: string;
  error?: string;
}

const VALID_PATTERNS: Record<NumberBase, RegExp> = {
  2: /^[01]+$/,
  8: /^[0-7]+$/,
  10: /^[0-9]+$/,
  16: /^[0-9a-fA-F]+$/,
};

export function convertNumberBase(raw: string, fromBase: NumberBase): BaseConversionResult {
  const trimmed = raw.trim().replace(/[\s_]/g, '');
  if (!trimmed) {
    return { valid: false, error: 'Enter an integer value to convert.' };
  }

  const negative = trimmed.startsWith('-');
  const magnitude = (negative ? trimmed.slice(1) : trimmed).replace(/^0[bBoOxX]/, '');
  if (!magnitude || !VALID_PATTERNS[fromBase].test(magnitude)) {
    return { valid: false, error: `Invalid digit for base-${fromBase} input.` };
  }

  try {
    const prefix = fromBase === 2 ? '0b' : fromBase === 8 ? '0o' : fromBase === 16 ? '0x' : '';
    const bigVal = BigInt(`${prefix}${magnitude}`);
    const signed = negative ? -bigVal : bigVal;
    const sign = signed < 0n ? '-' : '';
    const abs = signed < 0n ? -signed : signed;

    return {
      valid: true,
      decimal: `${sign}${abs.toString(10)}`,
      binary: `${sign}${abs.toString(2)}`,
      octal: `${sign}${abs.toString(8)}`,
      hex: `${sign}${abs.toString(16).toUpperCase()}`,
    };
  } catch {
    return { valid: false, error: 'Unable to parse numeric value.' };
  }
}
