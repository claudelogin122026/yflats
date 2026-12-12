'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type SavedCtx = { saved: string[]; toggle: (slug: string) => void; isSaved: (slug: string) => boolean };

const Ctx = createContext<SavedCtx>({ saved: [], toggle: () => {}, isSaved: () => false });
const KEY = 'yflats-saved';

export function SavedProvider({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setSaved(JSON.parse(raw));
    } catch {
      /* storage unavailable */
    }
  }, []);

  const toggle = (slug: string) => {
    setSaved((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  };

  return <Ctx.Provider value={{ saved, toggle, isSaved: (s) => saved.includes(s) }}>{children}</Ctx.Provider>;
}

export const useSaved = () => useContext(Ctx);
