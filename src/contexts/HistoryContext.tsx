"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";

export type HistoryEntry = {
  type: "work" | "break";
  durationMinutes: number;
  completedAt: number;
};

const STORAGE_KEY = "pomodoro-history";

function loadFromStorage(): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HistoryEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveToStorage(entries: HistoryEntry[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // ignore
  }
}

type HistoryContextValue = {
  entries: HistoryEntry[];
  addEntry: (entry: Omit<HistoryEntry, "completedAt">) => void;
  clearHistory: () => void;
};

const HistoryContext = createContext<HistoryContextValue | null>(null);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    setEntries(loadFromStorage());
  }, []);

  const addEntry = useCallback(
    (entry: Omit<HistoryEntry, "completedAt">) => {
      const newEntry: HistoryEntry = {
        ...entry,
        completedAt: Date.now(),
      };
      setEntries((prev) => {
        const next = [newEntry, ...prev].slice(0, 50);
        saveToStorage(next);
        return next;
      });
    },
    []
  );

  const clearHistory = useCallback(() => {
    setEntries([]);
    saveToStorage([]);
  }, []);

  return (
    <HistoryContext.Provider value={{ entries, addEntry, clearHistory }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory(): HistoryContextValue {
  const ctx = useContext(HistoryContext);
  if (!ctx) {
    throw new Error("useHistory must be used within HistoryProvider");
  }
  return ctx;
}
