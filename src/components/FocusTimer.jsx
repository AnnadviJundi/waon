import { useEffect, useState } from "react";

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

function formatClock(value) {
  const minutes = Math.floor(value / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (value % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export default function FocusTimer({ onBreakStart, onFocusResume }) {
  const [mode, setMode] = useState("focus");
  const [remainingSeconds, setRemainingSeconds] = useState(FOCUS_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) {
      return;
    }

    const timerId = window.setInterval(() => {
      setRemainingSeconds((current) => {
        if (current > 1) {
          return current - 1;
        }

        if (mode === "focus") {
          setMode("break");
          onBreakStart?.();
          return BREAK_SECONDS;
        }

        setMode("focus");
        onFocusResume?.();
        return FOCUS_SECONDS;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [mode, onBreakStart, onFocusResume, running]);

  return (
    <section className="w-full rounded-[1.5rem] border border-clay/10 bg-white/[0.03] p-4 text-right">
      <div className="font-serifjp text-3xl text-clay">{formatClock(remainingSeconds)}</div>
      <button
        aria-label={running ? "Pause timer" : "Start timer"}
        className="mt-3 rounded-full border border-clay/10 px-4 py-1 text-sm text-sage transition hover:bg-white/5"
        onClick={() => setRunning((current) => !current)}
        type="button"
      >
        {running ? "Pause" : "Start"}
      </button>
    </section>
  );
}
