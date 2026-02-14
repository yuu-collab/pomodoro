"use client";

import { HistoryProvider } from "@/contexts/HistoryContext";
import { PomodoroTimer } from "@/components/PomodoroTimer";
import { HistoryList } from "@/components/HistoryList";
import { MurmurSpace } from "@/components/MurmurSpace";

export default function Home() {
  return (
    <HistoryProvider>
      <main className="apple-bg min-h-screen flex flex-col items-center justify-center px-4 py-8 md:py-12">
        <div className="w-full max-w-lg mx-auto space-y-10">
          <header className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-[#e85d4c] via-[#6366f1] to-[#34c759] bg-clip-text text-transparent">
              Pomodoro
            </h1>
            <p className="text-base font-semibold text-[var(--foreground)]/75 mt-1">
              集中と休憩のリズムで、今日も進めよう
            </p>
          </header>

          <PomodoroTimer />

          <section className="glass rounded-2xl border border-[var(--surface-border)] p-5 ring-1 ring-[var(--surface-border)]">
            <h2 className="text-sm font-bold bg-gradient-to-r from-[#6366f1] to-[#ec4899] bg-clip-text text-transparent mb-3">
              完了したセッション
            </h2>
            <HistoryList />
          </section>

          <MurmurSpace />
        </div>
      </main>
    </HistoryProvider>
  );
}
