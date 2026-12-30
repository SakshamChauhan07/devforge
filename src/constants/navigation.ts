import type { CategoryMeta } from '../types/tool';

export const TOOL_CATEGORIES: CategoryMeta[] = [
  {
    id: 'formatters',
    label: 'Formatters & Data',
    description: 'Validate, pretty-print, and transform structured payloads.',
  },
  {
    id: 'encoders',
    label: 'Encoders & Security',
    description: 'Inspect tokens, URLs, Base64 strings, and cryptographic digests.',
  },
  {
    id: 'generators',
    label: 'Generators',
    description: 'Create unique identifiers, strong passwords, and numeric bases.',
  },
  {
    id: 'text',
    label: 'Text & Patterns',
    description: 'Test regexes, diff documents, convert casing, and preview Markdown.',
  },
  {
    id: 'time-color',
    label: 'Time & Color',
    description: 'Convert Unix epochs, explain cron schedules, and verify contrast.',
  },
  {
    id: 'productivity',
    label: 'Productivity',
    description: 'Store reusable snippets and track focused work intervals.',
  },
];

export const STORAGE_KEYS = {
  settings: 'devforge:settings',
  favorites: 'devforge:favorites',
  history: 'devforge:history',
  snippets: 'devforge:snippets',
  pomodoroSessions: 'devforge:pomodoro-sessions',
} as const;

export const SHORTCUT_REFERENCE = [
  { keys: ['Ctrl', 'K'], description: 'Open command palette' },
  { keys: ['?'], description: 'Open keyboard shortcuts guide' },
  { keys: ['Esc'], description: 'Close active modal or mobile sidebar' },
  { keys: ['G', 'H'], description: 'Jump to Dashboard home' },
  { keys: ['G', 'S'], description: 'Jump to Settings' },
] as const;
