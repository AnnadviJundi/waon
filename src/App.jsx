import { useState } from "react";
import AmbientMixer from "./components/AmbientMixer";
import FocusTimer from "./components/FocusTimer";
import RainScene from "./components/RainScene";
import WaonLogo from "./components/WaonLogo";
import YouTubePlayer from "./components/YouTubePlayer";
import { TRACKS } from "./lib/tracks";

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [timerMode, setTimerMode] = useState("focus");
  const [shouldPauseForBreak, setShouldPauseForBreak] = useState(false);

  const startSession = () => {
    setHasStarted(true);
  };

  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-10 text-clay"
      onClick={!hasStarted ? startSession : undefined}
    >
      <RainScene />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center gap-10">
        <WaonLogo />

        <YouTubePlayer
          hasStarted={hasStarted}
          onNext={() => setCurrentTrackIndex((index) => (index + 1) % TRACKS.length)}
          onPrevious={() =>
            setCurrentTrackIndex((index) => (index - 1 + TRACKS.length) % TRACKS.length)
          }
          shouldPauseForBreak={shouldPauseForBreak}
          timerMode={timerMode}
          track={TRACKS[currentTrackIndex]}
        />

        <div className="flex w-full max-w-2xl flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <AmbientMixer />
          <FocusTimer
            onBreakStart={() => {
              setTimerMode("break");
              setShouldPauseForBreak(true);
            }}
            onFocusResume={() => {
              setTimerMode("focus");
              setShouldPauseForBreak(false);
            }}
          />
        </div>
      </div>
    </main>
  );
}
