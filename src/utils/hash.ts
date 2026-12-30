export type HashAlgorithm = 'SHA-1' | 'SHA-256' | 'SHA-384' | 'SHA-512';

function bufferToHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function isWebCryptoAvailable(): boolean {
  return typeof crypto !== 'undefined' && Boolean(crypto.subtle);
}

export async function computeDigest(
  input: string,
  algorithm: HashAlgorithm,
  secretKey?: string,
): Promise<string> {
  if (!isWebCryptoAvailable()) {
    throw new Error('Web Crypto API is unavailable in this environment.');
  }

  const encoder = new TextEncoder();
  const data = encoder.encode(input);

  if (secretKey && secretKey.length > 0) {
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(secretKey),
      { name: 'HMAC', hash: algorithm },
      false,
      ['sign'],
    );
    const sig = await crypto.subtle.sign('HMAC', key, data);
    return bufferToHex(sig);
  }

  const digest = await crypto.subtle.digest(algorithm, data);
  return bufferToHex(digest);
}

export function formatHashOutput(hex: string, uppercase: boolean): string {
  return uppercase ? hex.toUpperCase() : hex.toLowerCase();
}
