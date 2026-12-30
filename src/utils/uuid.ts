function randomByteHex(byteCount: number): string {
  const bytes = new Uint8Array(byteCount);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < byteCount; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function generateUuidV4(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const hex = randomByteHex(16);
  const chars = hex.split('');
  chars[12] = '4';
  const variant = (parseInt(chars[16], 16) & 0x3) | 0x8;
  chars[16] = variant.toString(16);
  const normalized = chars.join('');
  return `${normalized.slice(0, 8)}-${normalized.slice(8, 12)}-${normalized.slice(12, 16)}-${normalized.slice(16, 20)}-${normalized.slice(20)}`;
}

export function generateBulkUuids(
  count: number,
  options: { uppercase?: boolean; noHyphens?: boolean } = {},
): string[] {
  const safeCount = Math.max(1, Math.min(200, Math.floor(count)));
  return Array.from({ length: safeCount }, () => {
    let value = generateUuidV4();
    if (options.noHyphens) value = value.replace(/-/g, '');
    if (options.uppercase) value = value.toUpperCase();
    return value;
  });
}

export function generateShortId(length = 12): string {
  const alphabet = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const safeLength = Math.max(4, Math.min(64, Math.floor(length)));
  const bytes = new Uint8Array(safeLength);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < safeLength; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
}
