import { describe, expect, it } from 'vitest';
import {
  computeTextStats,
  toCamelCase,
  toConstantCase,
  toKebabCase,
  toPascalCase,
  toSnakeCase,
  toTitleCase,
} from './textCase';

describe('textCase utilities', () => {
  it('converts between common naming conventions', () => {
    const sample = 'devForge_api-client v2';
    expect(toCamelCase(sample)).toBe('devForgeApiClientV2');
    expect(toPascalCase(sample)).toBe('DevForgeApiClientV2');
    expect(toSnakeCase(sample)).toBe('dev_forge_api_client_v2');
    expect(toKebabCase(sample)).toBe('dev-forge-api-client-v2');
    expect(toConstantCase(sample)).toBe('DEV_FORGE_API_CLIENT_V2');
    expect(toTitleCase(sample)).toBe('Dev Forge Api Client V2');
  });

  it('computes accurate text metrics', () => {
    const stats = computeTextStats('one two\nthree four');
    expect(stats.words).toBe(4);
    expect(stats.lines).toBe(2);
    expect(stats.readingTimeMinutes).toBe(1);
  });
});
