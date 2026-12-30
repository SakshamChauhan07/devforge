import type { RouteId } from './tool';

export type ThemeMode = 'dark' | 'light';
export type AccentColor = 'indigo' | 'emerald' | 'amber' | 'rose';
export type EditorFontSize = 'sm' | 'md' | 'lg';

export interface AppSettings {
  theme: ThemeMode;
  accent: AccentColor;
  editorFontSize: EditorFontSize;
  soundEnabled: boolean;
}

export interface ToolHistoryEntry {
  toolId: Exclude<RouteId, 'home' | 'settings'>;
  visitedAt: number;
}

export interface CodeSnippet {
  id: string;
  title: string;
  language: string;
  tags: string[];
  content: string;
  updatedAt: number;
}

export interface PomodoroSession {
  id: string;
  mode: 'focus' | 'short-break' | 'long-break';
  durationMinutes: number;
  completedAt: number;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'info' | 'success' | 'error';
}
