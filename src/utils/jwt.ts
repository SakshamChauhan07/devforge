import { decodeBase64 } from './base64';

export interface JwtInspection {
  valid: boolean;
  header?: Record<string, unknown>;
  payload?: Record<string, unknown>;
  signature?: string;
  issuedAt?: string;
  expiresAt?: string;
  isExpired?: boolean;
  error?: string;
}

function toIsoDate(value: unknown): string | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value)) return undefined;
  return new Date(value * 1000).toISOString();
}

export function inspectJwt(token: string, nowMs = Date.now()): JwtInspection {
  const trimmed = token.trim().replace(/^Bearer\s+/i, '');
  if (!trimmed) {
    return { valid: false, error: 'Paste a JWT token to decode its header and payload.' };
  }

  const parts = trimmed.split('.');
  if (parts.length !== 3) {
    return { valid: false, error: 'JWT must have 3 dot-separated segments (header.payload.signature).' };
  }

  const headerDecoded = decodeBase64(parts[0]);
  const payloadDecoded = decodeBase64(parts[1]);
  if (headerDecoded.error || payloadDecoded.error) {
    return { valid: false, error: 'Unable to Base64URL-decode JWT segments.' };
  }

  try {
    const header = JSON.parse(headerDecoded.output) as Record<string, unknown>;
    const payload = JSON.parse(payloadDecoded.output) as Record<string, unknown>;
    const exp = typeof payload.exp === 'number' ? payload.exp : undefined;

    return {
      valid: true,
      header,
      payload,
      signature: parts[2],
      issuedAt: toIsoDate(payload.iat),
      expiresAt: toIsoDate(payload.exp),
      isExpired: exp !== undefined ? exp * 1000 < nowMs : undefined,
    };
  } catch {
    return { valid: false, error: 'JWT header or payload is not valid JSON.' };
  }
}
