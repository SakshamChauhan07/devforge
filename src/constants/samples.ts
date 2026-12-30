import type { CodeSnippet } from '../types/app';

export const SAMPLE_JSON = `{
  "service": "devforge",
  "version": "1.0.0",
  "features": ["json", "regex", "jwt", "diff"],
  "localFirst": true,
  "limits": {
    "maxSnippets": 500,
    "autosaveMs": 250
  }
}`;

export const SAMPLE_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' +
  'eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkRldkZvcmdlIFVzZXIiLCJyb2xlIjoiZW5naW5lZXIiLCJpYXQiOjE3MzU1MjY0MDAsImV4cCI6MTg5MzQ1NjAwMH0.' +
  'SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

export const SAMPLE_DIFF_LEFT = `function greet(name) {
  console.log("Hello " + name);
  return true;
}`;

export const SAMPLE_DIFF_RIGHT = `function greet(name: string): string {
  const message = \`Hello, \${name}!\`;
  return message;
}`;

export const SAMPLE_MARKDOWN = `# DevForge Notes

Fast, **local-first** developer tools running in your browser.

## Highlights
- Zero external backend
- Instant live transforms
- Keyboard-friendly command palette

> Tip: Press \`Ctrl+K\` to jump to any tool.

\`\`\`ts
export const add = (a: number, b: number) => a + b;
\`\`\`
`;

export const DEFAULT_SNIPPETS: CodeSnippet[] = [
  {
    id: 'starter-fetch',
    title: 'Typed Fetch Helper',
    language: 'typescript',
    tags: ['fetch', 'api', 'typescript'],
    content: `export async function fetchJson<T>(url: string): Promise<T> {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n  return (await res.json()) as T;\n}`,
    updatedAt: 1767052800000,
  },
  {
    id: 'starter-debounce',
    title: 'Classic Debounce',
    language: 'typescript',
    tags: ['utils', 'performance'],
    content: `export function debounce<T extends (...args: never[]) => void>(fn: T, ms = 200) {\n  let timer: ReturnType<typeof setTimeout>;\n  return (...args: Parameters<T>) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}`,
    updatedAt: 1767052800000,
  },
];
