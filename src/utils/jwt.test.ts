import { describe, expect, it } from 'vitest';
import { SAMPLE_JWT } from '../constants/samples';
import { inspectJwt } from './jwt';

describe('inspectJwt', () => {
  it('decodes a valid JWT and detects active expiry', () => {
    const result = inspectJwt(SAMPLE_JWT, 1735600000 * 1000);
    expect(result.valid).toBe(true);
    expect(result.header?.alg).toBe('HS256');
    expect(result.payload?.name).toBe('DevForge User');
    expect(result.isExpired).toBe(false);
  });

  it('marks expired JWTs correctly and strips Bearer prefix', () => {
    const result = inspectJwt(`Bearer ${SAMPLE_JWT}`, 2000000000 * 1000);
    expect(result.valid).toBe(true);
    expect(result.isExpired).toBe(true);
  });

  it('rejects tokens without three segments', () => {
    expect(inspectJwt('abc.def').valid).toBe(false);
  });
});
