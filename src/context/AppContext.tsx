import React from 'react';

type Accent = 'teal' | 'amber' | 'rose';

type AppContextValue = {
  focusMode: boolean;
  accent: Accent;
  toggleFocus: () => void;
  setAccent: (accent: Accent) => void;
};

const AppContext = React.createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [focusMode, setFocusMode] = React.useState(false);
  const [accent, setAccent] = React.useState<Accent>('teal');

  const value = React.useMemo(
    () => ({
      focusMode,
      accent,
      toggleFocus: () => setFocusMode(prev => !prev),
      setAccent,
    }),
    [focusMode, accent],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = React.useContext(AppContext);
  if (!ctx) throw new Error('UseAppContext must be used within AppProvider.');
  return ctx;
}
