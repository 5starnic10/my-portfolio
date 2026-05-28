import { createContext, useContext, useMemo } from 'react';
import { normalizeQuery } from '../utils/explorerSearch';

const ExplorerSearchContext = createContext({ query: '', hasQuery: false });

export const ExplorerSearchProvider = ({ query, children }) => {
  const value = useMemo(() => {
    const normalized = normalizeQuery(query);
    return { query, hasQuery: normalized.length > 0 };
  }, [query]);

  return <ExplorerSearchContext.Provider value={value}>{children}</ExplorerSearchContext.Provider>;
};

export const useExplorerSearch = () => useContext(ExplorerSearchContext);
