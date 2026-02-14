"use client";

import { useState, useEffect, useCallback } from "react";

export type Murmur = {
  id: string;
  text: string;
  createdAt: number;
};

const STORAGE_KEY = "pomodoro-murmurs";
const MAX_MURMURS = 100;

function loadFromStorage(): Murmur[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Murmur[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveToStorage(murmurs: Murmur[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(murmurs));
  } catch {
    // ignore
  }
}

function formatMurmurDate(ts: number): string {
  const d = new Date(ts);
  const today = new Date();
  const isToday =
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear();
  const dateStr = d.toLocaleDateString("ja-JP", {
    month: "numeric",
    day: "numeric",
  });
  const timeStr = d.toLocaleTimeString("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return isToday ? `今日 ${timeStr}` : `${dateStr} ${timeStr}`;
}

export function MurmurSpace() {
  const [murmurs, setMurmurs] = useState<Murmur[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    setMurmurs(loadFromStorage());
  }, []);

  const addMurmur = useCallback(() => {
    const text = input.trim();
    if (!text) return;
    const newMurmur: Murmur = {
      id: crypto.randomUUID(),
      text,
      createdAt: Date.now(),
    };
    setMurmurs((prev) => {
      const next = [newMurmur, ...prev].slice(0, MAX_MURMURS);
      saveToStorage(next);
      return next;
    });
    setInput("");
  }, [input]);

  const deleteMurmur = useCallback((id: string) => {
    setMurmurs((prev) => {
      const next = prev.filter((m) => m.id !== id);
      saveToStorage(next);
      return next;
    });
  }, []);

  return (
    <section className="glass rounded-2xl border border-[var(--surface-border)] p-5 ring-1 ring-[var(--surface-border)]">
      <h2 className="text-sm font-bold bg-gradient-to-r from-[#ec4899] to-[#f59e0b] bg-clip-text text-transparent mb-3">
        毎日のつぶやき
      </h2>

      <div className="flex gap-2 mb-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              addMurmur();
            }
          }}
          placeholder="今日の気持ちやメモをここに..."
          rows={2}
          className="flex-1 min-w-0 rounded-xl border border-[var(--surface-border)] bg-white/80 dark:bg-black/20 px-3 py-2 text-sm font-medium text-[var(--foreground)] placeholder:text-[var(--foreground)]/40 focus:outline-none focus:ring-2 focus:ring-pink-400/50 resize-none"
        />
        <button
          type="button"
          onClick={addMurmur}
          disabled={!input.trim()}
          className="shrink-0 px-4 py-2 rounded-xl bg-gradient-to-r from-[#ec4899] to-[#f472b6] text-white text-sm font-bold hover:opacity-90 disabled:opacity-50 transition-opacity shadow-md shadow-pink-500/20"
        >
          つぶやく
        </button>
      </div>

      {murmurs.length === 0 ? (
        <p className="text-sm font-semibold text-[var(--foreground)]/50 py-3 text-center">
          まだつぶやきがありません。上の欄に書いて「つぶやく」を押そう
        </p>
      ) : (
        <ul className="space-y-2 max-h-48 overflow-y-auto">
          {murmurs.map((m) => (
            <li
              key={m.id}
              className="group flex items-start gap-2 py-2 px-3 rounded-xl bg-white/50 dark:bg-black/20 border border-[var(--surface-border)]"
            >
              <p className="flex-1 min-w-0 text-sm font-medium text-[var(--foreground)] whitespace-pre-wrap break-words">
                {m.text}
              </p>
              <div className="flex items-center gap-1 shrink-0">
                <span className="text-xs font-medium text-[var(--foreground)]/50 tabular-nums">
                  {formatMurmurDate(m.createdAt)}
                </span>
                <button
                  type="button"
                  onClick={() => deleteMurmur(m.id)}
                  aria-label="削除"
                  className="p-1 rounded-lg text-[var(--foreground)]/40 hover:text-red-500 hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 6h18" />
                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                    <line x1="10" y1="11" x2="10" y2="17" />
                    <line x1="14" y1="11" x2="14" y2="17" />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
