"use client";

type Props = {
  secondsLeft: number;
  totalSeconds: number;
  mode: "work" | "break";
};

export function TimerDisplay({ secondsLeft, totalSeconds, mode }: Props) {
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const progress = 1 - secondsLeft / totalSeconds;
  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
      <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="workGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e85d4c" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="breakGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34c759" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke="var(--surface-border)"
          strokeWidth="6"
        />
        <circle
          className="progress-ring-circle"
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke={mode === "work" ? "url(#workGradient)" : "url(#breakGradient)"}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <div className="relative text-center">
        <span
          className={`text-7xl md:text-8xl font-bold tabular-nums tracking-tighter ${
            mode === "work"
              ? "bg-gradient-to-br from-[#e85d4c] to-[#f59e0b] bg-clip-text text-transparent"
              : "bg-gradient-to-br from-[#34c759] to-[#22d3ee] bg-clip-text text-transparent"
          }`}
        >
          {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </span>
        <p
          className={`text-base font-semibold mt-2 ${
            mode === "work" ? "text-[var(--work)]" : "text-[var(--break)]"
          }`}
        >
          {mode === "work" ? "集中" : "休憩"}
        </p>
      </div>
    </div>
  );
}
