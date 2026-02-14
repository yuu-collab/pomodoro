"use client";

import { useState, useEffect, useCallback } from "react";
import { TimerDisplay } from "./TimerDisplay";
import { useHistory } from "@/contexts/HistoryContext";

const WORK_DURATION_OPTIONS = [10, 25, 60] as const;
const BREAK_MINUTES = 5;

type Mode = "work" | "break";
type WorkDuration = (typeof WORK_DURATION_OPTIONS)[number];

export function PomodoroTimer() {
  const [mode, setMode] = useState<Mode>("work");
  const [workDuration, setWorkDuration] = useState<WorkDuration>(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const { addEntry } = useHistory();

  const workSeconds = workDuration * 60;
  const totalSeconds = mode === "work" ? workSeconds : BREAK_MINUTES * 60;

  const switchMode = useCallback(() => {
    if (mode === "work") {
      addEntry({ type: "work", durationMinutes: workDuration });
      setMode("break");
      setSecondsLeft(BREAK_MINUTES * 60);
    } else {
      addEntry({ type: "break", durationMinutes: BREAK_MINUTES });
      setMode("work");
      setSecondsLeft(workSeconds);
    }
  }, [mode, addEntry, workDuration, workSeconds]);

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          switchMode();
          return mode === "work" ? BREAK_MINUTES * 60 : workSeconds;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning, mode, switchMode, workSeconds]);

  const handleStartPause = () => setIsRunning((r) => !r);
  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(mode === "work" ? workSeconds : BREAK_MINUTES * 60);
  };

  const selectWorkDuration = (minutes: WorkDuration) => {
    if (isRunning) return;
    setWorkDuration(minutes);
    if (mode === "work") setSecondsLeft(minutes * 60);
  };

  const selectMode = (newMode: Mode) => {
    if (!isRunning) {
      setMode(newMode);
      setSecondsLeft(newMode === "work" ? workSeconds : BREAK_MINUTES * 60);
    }
  };

  return (
    <div className="glass rounded-3xl border border-[var(--surface-border)] p-8 flex flex-col items-center shadow-xl shadow-indigo-200/20 dark:shadow-indigo-900/10">
      {/* 作業時間オプション: 10分 / 25分 / 60分 */}
      <div className="w-full mb-4">
        <p className="text-xs font-bold text-[var(--foreground)]/60 mb-2 text-center">
          作業時間
        </p>
        <div className="flex gap-2 justify-center flex-wrap">
          {WORK_DURATION_OPTIONS.map((min) => (
            <button
              key={min}
              onClick={() => selectWorkDuration(min)}
              disabled={isRunning}
              className={`px-3 py-2 rounded-xl text-sm font-bold transition-all disabled:opacity-50 ${
                workDuration === min
                  ? "bg-gradient-to-r from-[var(--work)] to-[var(--work-light)] text-white shadow-md shadow-[var(--work)]/25"
                  : "bg-[var(--surface)] text-[var(--foreground)]/70 hover:bg-orange-100 dark:hover:bg-orange-900/20 border border-orange-200/50 dark:border-orange-700/30"
              }`}
            >
              {min === 60 ? "1時間" : `${min}分`}
            </button>
          ))}
        </div>
      </div>

      {/* 作業 / 休憩 モード切り替え */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => selectMode("work")}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
            mode === "work"
              ? "bg-gradient-to-r from-[var(--work)] to-[var(--work-light)] text-white shadow-lg shadow-[var(--work)]/30"
              : "bg-[var(--surface)] text-[var(--foreground)]/70 hover:bg-orange-100 dark:hover:bg-orange-900/20 border border-orange-200/50 dark:border-orange-700/30"
          }`}
        >
          作業 {workDuration === 60 ? "1時間" : `${workDuration}分`}
        </button>
        <button
          onClick={() => selectMode("break")}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
            mode === "break"
              ? "bg-gradient-to-r from-[var(--break)] to-[var(--break-light)] text-white shadow-lg shadow-[var(--break)]/30"
              : "bg-[var(--surface)] text-[var(--foreground)]/70 hover:bg-emerald-100 dark:hover:bg-emerald-900/20 border border-emerald-200/50 dark:border-emerald-700/30"
          }`}
        >
          休憩 {BREAK_MINUTES}分
        </button>
      </div>

      <TimerDisplay
        secondsLeft={secondsLeft}
        totalSeconds={totalSeconds}
        mode={mode}
      />

      <div className="flex gap-3 mt-6">
        <button
          onClick={handleStartPause}
          className="px-8 py-3 rounded-full bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white font-bold hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/30"
        >
          {isRunning ? "一時停止" : "開始"}
        </button>
        <button
          onClick={handleReset}
          className="px-6 py-3 rounded-full border-2 border-amber-300 dark:border-amber-600 text-amber-700 dark:text-amber-400 font-bold hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors"
        >
          リセット
        </button>
      </div>
    </div>
  );
}
