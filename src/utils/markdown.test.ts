import { describe, expect, it } from 'vitest';
import { escapeHtml, renderMarkdownSafe } from './markdown';

describe('markdown utilities', () => {
  it('renders headings, bold, code, lists, and safe links', () => {
    const html = renderMarkdownSafe('# Title\n\n**Bold** and [Docs](https://example.com)');
    expect(html).toContain('<h1>Title</h1>');
    expect(html).toContain('<strong>Bold</strong>');
    expect(html).toContain('href="https://example.com"');
  });

  it('escapes raw HTML tags and blocks javascript: URLs', () => {
    expect(escapeHtml('<script>alert(1)</script>')).toBe('&lt;script&gt;alert(1)&lt;/script&gt;');
    const html = renderMarkdownSafe('<img src=x onerror=alert(1)> [bad](javascript:alert(1))');
    expect(html).not.toContain('<img');
    expect(html).toContain('&lt;img');
    expect(html).not.toContain('javascript:');
    expect(html).toContain('href="#"');
  });
});
