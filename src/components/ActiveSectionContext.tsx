import { createContext, useContext, useState, type ReactNode } from 'react';

/**
 * Tracks which in-page section is currently in view, so the sidebar can
 * highlight the matching anchor while the user scrolls a single long page.
 */
interface ActiveSectionValue {
  activeId: string | null;
  setActiveId: (id: string | null) => void;
}

const ActiveSectionContext = createContext<ActiveSectionValue>({
  activeId: null,
  setActiveId: () => {},
});

export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  return (
    <ActiveSectionContext.Provider value={{ activeId, setActiveId }}>
      {children}
    </ActiveSectionContext.Provider>
  );
}

export function useActiveSection() {
  return useContext(ActiveSectionContext);
}
