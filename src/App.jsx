import { useMemo, useState } from "react";
import { FiLink2, FiRotateCcw } from "react-icons/fi";
import FullscreenButton from "./components/FullscreenButton";
import FocusTimer from "./components/FocusTimer";
import RainScene from "./components/RainScene";
import SakuraLayer from "./components/SakuraLayer";
import WaonLogo from "./components/WaonLogo";
import YouTubePlayer from "./components/YouTubePlayer";
import { BACKGROUNDS, pickNextRandomIndex } from "./lib/backgrounds";
import { TRACKS } from "./lib/tracks";
import { extractYouTubeVideoId } from "./lib/youtubeUrl";

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentBackgroundIndex, setCurrentBackgroundIndex] = useState(0);
  const [customTrack, setCustomTrack] = useState(null);
  const [isUrlPanelOpen, setIsUrlPanelOpen] = useState(false);
  const [customUrlInput, setCustomUrlInput] = useState("");
  const [customUrlError, setCustomUrlError] = useState("");
  const [timerMode, setTimerMode] = useState("focus");
  const [shouldPauseForBreak, setShouldPauseForBreak] = useState(false);

  const activeTrack = useMemo(
    () => customTrack ?? TRACKS[currentTrackIndex],
    [customTrack, currentTrackIndex]
  );

  const handleBackgroundClick = () => {
    if (!hasStarted) {
      setHasStarted(true);
    }

    setCurrentBackgroundIndex((currentIndex) =>
      pickNextRandomIndex(currentIndex, BACKGROUNDS.length)
    );
  };

  const applyCustomTrack = () => {
    const videoId = extractYouTubeVideoId(customUrlInput);

    if (!videoId) {
      setCustomUrlError("Use a valid YouTube URL.");
      return;
    }

    setCustomTrack({
      videoId,
      title: "Your YouTube Track",
      artist: "Custom URL"
    });
    setCustomUrlError("");
    setHasStarted(true);
  };

  const resetToWaonPlaylist = () => {
    setCustomTrack(null);
    setCustomUrlError("");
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
          onNext={() => {
            if (customTrack) {
              return;
            }

            setCurrentTrackIndex((index) => (index + 1) % TRACKS.length);
          }}
          onPrevious={() => {
            if (customTrack) {
              return;
            }

            setCurrentTrackIndex((index) => (index - 1 + TRACKS.length) % TRACKS.length);
          }}
          shouldPauseForBreak={shouldPauseForBreak}
          timerMode={timerMode}
          track={activeTrack}
        />

        <div className="grid w-full max-w-2xl gap-4 md:grid-cols-[1.35fr_0.85fr] md:items-start">
          <div className="w-full rounded-[1.5rem] border border-clay/10 bg-black/10 p-3 backdrop-blur-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                aria-expanded={isUrlPanelOpen}
                aria-label="Open custom YouTube URL input"
                className="flex items-center gap-2 rounded-full border border-clay/10 px-3 py-1.5 text-sm text-sage transition hover:bg-white/5"
                onClick={() => setIsUrlPanelOpen((current) => !current)}
                type="button"
              >
                <FiLink2 size={14} />
                <span>Custom URL</span>
              </button>

              {customTrack ? (
                <button
                  aria-label="Back to Waon playlist"
                  className="flex items-center gap-2 rounded-full border border-clay/10 px-3 py-1.5 text-sm text-sage transition hover:bg-white/5"
                  onClick={resetToWaonPlaylist}
                  type="button"
                >
                  <FiRotateCcw size={14} />
                  <span>Waon Playlist</span>
                </button>
              ) : null}
            </div>

            {isUrlPanelOpen ? (
              <div className="mt-3 space-y-3">
                <input
                  aria-label="YouTube URL"
                  className="w-full rounded-2xl border border-clay/10 bg-black/15 px-4 py-3 text-sm text-clay outline-none placeholder:text-sage/45 focus:border-clay/30"
                  onChange={(event) => setCustomUrlInput(event.target.value)}
                  placeholder="Paste YouTube URL"
                  type="text"
                  value={customUrlInput}
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    aria-label="Use YouTube URL"
                    className="rounded-full border border-clay/10 px-4 py-2 text-sm text-clay transition hover:bg-white/5"
                    onClick={applyCustomTrack}
                    type="button"
                  >
                    Use URL
                  </button>
                  {customUrlError ? (
                    <span className="text-xs uppercase tracking-[0.16em] text-[#d9b8a3]">
                      {customUrlError}
                    </span>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>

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
