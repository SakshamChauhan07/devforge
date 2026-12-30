import { useCallback } from 'react';
import { STORAGE_KEYS } from '../constants/navigation';
import type { ToolHistoryEntry } from '../types/app';
import type { ToolDefinition } from '../types/tool';
import { useLocalStorage } from './useLocalStorage';

const MAX_HISTORY = 8;
const INITIAL_HISTORY: ToolHistoryEntry[] = [];

export function useToolHistory() {
  const [history, setHistory] = useLocalStorage<ToolHistoryEntry[]>(
    STORAGE_KEYS.history,
    INITIAL_HISTORY,
  );

  const recordVisit = useCallback(
    (toolId: ToolDefinition['id']) => {
      setHistory((prev) => {
        const filtered = prev.filter((item) => item.toolId !== toolId);
        return [{ toolId, visitedAt: Date.now() }, ...filtered].slice(0, MAX_HISTORY);
      });
    },
    [setHistory],
  );

  const clearHistory = useCallback(() => setHistory([]), [setHistory]);

  return { history, recordVisit, clearHistory };
}
