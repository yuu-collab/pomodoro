"use client";

import { useHistory } from "@/contexts/HistoryContext";

export function HistoryList() {
  const { entries, clearHistory } = useHistory();

  if (entries.length === 0) {
    return (
      <p className="text-sm font-semibold text-[var(--foreground)]/55 py-4 text-center">
        まだセッションがありません。タイマーを完了するとここに表示されます。
      </p>
    );
  }

  return (
    <div className="space-y-1">
      <ul className="divide-y divide-[var(--surface-border)]">
        {entries.map((entry, i) => (
          <li
            key={`${entry.type}-${entry.completedAt}-${i}`}
            className="py-3 flex items-center justify-between text-sm font-semibold"
          >
            <span
              className={
                entry.type === "work"
                  ? "text-[var(--work)] font-bold"
                  : "text-[var(--break)] font-bold"
              }
            >
              {entry.type === "work" ? "作業" : "休憩"}{" "}
              {entry.type === "work" && entry.durationMinutes === 60
                ? "1時間"
                : `${entry.durationMinutes}分`}
            </span>
            <time className="text-[var(--foreground)]/60 tabular-nums font-medium">
              {new Date(entry.completedAt).toLocaleTimeString("ja-JP", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </time>
          </li>
        ))}
      </ul>
      <button
        onClick={clearHistory}
        className="w-full mt-3 py-2 text-sm font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-800 dark:hover:text-violet-300 transition-colors"
      >
        履歴をクリア
      </button>
    </div>
  );
}
