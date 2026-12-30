import { useCallback } from 'react';
import { STORAGE_KEYS } from '../constants/navigation';
import type { ToolDefinition } from '../types/tool';
import { useLocalStorage } from './useLocalStorage';

const INITIAL_FAVORITES: ToolDefinition['id'][] = ['json-formatter', 'regex-tester', 'jwt-decoder'];

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<ToolDefinition['id'][]>(
    STORAGE_KEYS.favorites,
    INITIAL_FAVORITES,
  );

  const toggleFavorite = useCallback(
    (toolId: ToolDefinition['id']) => {
      setFavorites((prev) =>
        prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId],
      );
    },
    [setFavorites],
  );

  const isFavorite = useCallback(
    (toolId: ToolDefinition['id']) => favorites.includes(toolId),
    [favorites],
  );

  return { favorites, toggleFavorite, isFavorite };
}
