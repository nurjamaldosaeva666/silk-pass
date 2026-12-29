import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Locale } from '../types';
import { strings, type Strings } from '../i18n/strings';

function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? '') as T;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue] as const;
}

function useAppValue() {
  const [locale, setLocale] = useStored<Locale>('sr-locale', 'uz');
  const [saved, setSaved] = useStored<string[]>('sr-saved', []);
  const [route, setRoute] = useStored<string[][]>('sr-route', []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return {
    locale,
    setLocale,
    t: strings[locale] as Strings,
    saved,
    toggleSaved: (id: string) =>
      setSaved((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])),
    route,
    setRoute,
    addToRoute: (id: string) =>
      setRoute((days) => {
        if (days.some((d) => d.includes(id))) return days;
        if (!days.length) return [[id]];
        return days.map((d, i) => (i === days.length - 1 ? [...d, id] : d));
      }),
  };
}

const AppContext = createContext<ReturnType<typeof useAppValue> | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  return <AppContext.Provider value={useAppValue()}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext)!;
