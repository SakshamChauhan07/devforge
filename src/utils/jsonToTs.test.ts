import { describe, expect, it } from 'vitest';
import { jsonToTypeScript } from './jsonToTs';

describe('jsonToTypeScript', () => {
  it('generates nested exported interfaces from JSON', () => {
    const result = jsonToTypeScript('{"name":"DevForge","meta":{"stars":10}}', 'Project');
    expect(result.error).toBeUndefined();
    expect(result.code).toContain('export interface Project');
    expect(result.code).toContain('name: string;');
    expect(result.code).toContain('export interface ProjectMeta');
    expect(result.code).toContain('stars: number;');
  });

  it('supports readonly and non-exported options', () => {
    const result = jsonToTypeScript('{"id":1,"tags":["ts"]}', 'Item', {
      exportTypes: false,
      readonlyProps: true,
    });
    expect(result.code).toContain('interface Item');
    expect(result.code).not.toContain('export interface Item');
    expect(result.code).toContain('readonly id: number;');
    expect(result.code).toContain('readonly tags: string[];');
  });

  it('returns error on invalid JSON', () => {
    expect(jsonToTypeScript('not-json').error).toBeTruthy();
  });
});
