import { describe, expect, it } from 'vitest';
import { generateBulkUuids, generateShortId, generateUuidV4 } from './uuid';

describe('uuid utilities', () => {
  it('generates valid v4 UUID strings', () => {
    const id = generateUuidV4();
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  it('formats bulk UUIDs with uppercase and noHyphens options', () => {
    const list = generateBulkUuids(4, { uppercase: true, noHyphens: true });
    expect(list).toHaveLength(4);
    expect(new Set(list).size).toBe(4);
    expect(list[0]).toMatch(/^[0-9A-F]{32}$/);
  });

  it('generates short alphanumeric IDs of requested length', () => {
    const shortId = generateShortId(16);
    expect(shortId).toMatch(/^[0-9a-zA-Z]{16}$/);
  });
});
