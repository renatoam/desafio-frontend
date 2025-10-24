import { useCallback } from 'react';
import { useSearchStore } from '../store/searchStore';

/**
 * Hook for managing search history
 */
export const useSearchHistory = () => {
  const history = useSearchStore(state => state.history);
  const addToHistory = useSearchStore(state => state.addToHistory);
  const clearHistory = useSearchStore(state => state.clearHistory);
  const removeFromHistory = useSearchStore(state => state.removeFromHistory);

  const addSearch = useCallback(
    (query: string) => {
      if (query.trim()) {
        addToHistory(query);
      }
    },
    [addToHistory]
  );

  const removeSearch = useCallback(
    (id: string) => {
      removeFromHistory(id);
    },
    [removeFromHistory]
  );

  const clearAll = useCallback(() => {
    clearHistory();
  }, [clearHistory]);

  return {
    history,
    addSearch,
    removeSearch,
    clearAll,
  };
};
