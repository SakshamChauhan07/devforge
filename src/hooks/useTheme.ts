import { useEffect } from 'react';
import type { AccentColor, EditorFontSize, ThemeMode } from '../types/app';

const FONT_SIZE_MAP: Record<EditorFontSize, string> = {
  sm: '0.8125rem',
  md: '0.875rem',
  lg: '0.96875rem',
};

export function useTheme(theme: ThemeMode, accent: AccentColor, editorFontSize: EditorFontSize) {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-accent', accent);
    root.style.setProperty('--editor-font-size', FONT_SIZE_MAP[editorFontSize]);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0b0f17' : '#f8fafc');
    }
  }, [theme, accent, editorFontSize]);
}
