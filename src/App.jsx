import { useState } from "react";
import FullscreenButton from "./components/FullscreenButton";
import FocusTimer from "./components/FocusTimer";
import RainScene from "./components/RainScene";
import SakuraLayer from "./components/SakuraLayer";
import WaonLogo from "./components/WaonLogo";
import YouTubePlayer from "./components/YouTubePlayer";
import { BACKGROUNDS, pickNextRandomIndex } from "./lib/backgrounds";
import { TRACKS } from "./lib/tracks";

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentBackgroundIndex, setCurrentBackgroundIndex] = useState(0);
  const [timerMode, setTimerMode] = useState("focus");
  const [shouldPauseForBreak, setShouldPauseForBreak] = useState(false);

  const handleBackgroundClick = () => {
    if (!hasStarted) {
      setHasStarted(true);
    }

    setCurrentBackgroundIndex((currentIndex) =>
      pickNextRandomIndex(currentIndex, BACKGROUNDS.length)
    );
  };

  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-10 text-clay"
      data-testid="waon-stage"
      onClick={handleBackgroundClick}
    >
      <RainScene imageUrl={BACKGROUNDS[currentBackgroundIndex]} />
      <SakuraLayer />
      <FullscreenButton />

      <div
        className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center gap-8 px-1 sm:gap-10"
        onClick={(event) => event.stopPropagation()}
      >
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

        <div className="w-full max-w-sm">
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
