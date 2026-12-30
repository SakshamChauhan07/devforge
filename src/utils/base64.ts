export interface Base64Result {
  output: string;
  error?: string;
}

export function encodeBase64(input: string, urlSafe = false): Base64Result {
  try {
    const bytes = new TextEncoder().encode(input);
    let binary = '';
    for (const byte of bytes) {
      binary += String.fromCharCode(byte);
    }
    let encoded = btoa(binary);
    if (urlSafe) {
      encoded = encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    return { output: encoded };
  } catch (err) {
    return { output: '', error: err instanceof Error ? err.message : 'Encoding failed' };
  }
}

export function decodeBase64(input: string): Base64Result {
  const cleaned = input.replace(/\s+/g, '');
  if (!cleaned) return { output: '' };

  try {
    let normalized = cleaned.replace(/-/g, '+').replace(/_/g, '/');
    const padLength = normalized.length % 4;
    if (padLength === 1) {
      return { output: '', error: 'Invalid Base64 length' };
    }
    if (padLength > 0) {
      normalized += '='.repeat(4 - padLength);
    }
    const binary = atob(normalized);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return { output: new TextDecoder('utf-8', { fatal: false }).decode(bytes) };
  } catch {
    return { output: '', error: 'Invalid Base64 string' };
  }
}
