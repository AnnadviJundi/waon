import { useEffect, useRef, useState } from "react";
import { FiPause, FiPlay, FiSkipBack, FiSkipForward, FiVolume2 } from "react-icons/fi";
import { loadYouTubeApi } from "../lib/youtube";

function formatTime(value) {
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export default function YouTubePlayer({
  hasStarted,
  track,
  onNext,
  onPrevious,
  shouldPauseForBreak,
  timerMode
}) {
  const hostRef = useRef(null);
  const playerRef = useRef(null);
  const progressTimerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(40);

  useEffect(() => {
    if (!hasStarted || playerRef.current || !hostRef.current) {
      return;
    }

    let isCancelled = false;

    loadYouTubeApi().then((YT) => {
      if (isCancelled) {
        return;
      }

      playerRef.current = new YT.Player(hostRef.current, {
        height: "0",
        width: "0",
        videoId: track.videoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          rel: 0,
          modestbranding: 1
        },
        events: {
          onReady: (event) => {
            event.target.setVolume(volume);
            event.target.playVideo();
          },
          onStateChange: (event) => {
            const state = event.data;
            setIsPlaying(state === YT.PlayerState.PLAYING);

            if (state === YT.PlayerState.ENDED) {
              onNext();
            }
          }
        }
      });
    });

    return () => {
      isCancelled = true;
    };
  }, [hasStarted, onNext, track.videoId, volume]);

  useEffect(() => {
    if (!playerRef.current || !hasStarted) {
      return;
    }

    playerRef.current.loadVideoById(track.videoId);
  }, [hasStarted, track.videoId]);

  useEffect(() => {
    if (!playerRef.current) {
      return;
    }

    playerRef.current.setVolume(volume);
  }, [volume]);

  useEffect(() => {
    if (!playerRef.current) {
      return;
    }

    if (shouldPauseForBreak && timerMode === "break") {
      playerRef.current.pauseVideo();
      return;
    }

    if (!shouldPauseForBreak && timerMode === "focus" && hasStarted) {
      playerRef.current.playVideo();
    }
  }, [hasStarted, shouldPauseForBreak, timerMode]);

  useEffect(() => {
    progressTimerRef.current = window.setInterval(() => {
      if (!playerRef.current?.getCurrentTime) {
        return;
      }

      setCurrentTime(playerRef.current.getCurrentTime() || 0);
      setDuration(playerRef.current.getDuration() || 0);
    }, 1000);

    return () => {
      window.clearInterval(progressTimerRef.current);
    };
  }, []);

  const togglePlayback = () => {
    if (!playerRef.current) {
      return;
    }

    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  };

  const handleSeek = (event) => {
    const nextTime = Number(event.target.value);
    setCurrentTime(nextTime);
    playerRef.current?.seekTo(nextTime, true);
  };

  return (
    <section className="w-full max-w-2xl rounded-[2rem] border border-clay/10 bg-white/[0.04] px-6 py-6 backdrop-blur-sm">
      <div className="sr-only" ref={hostRef} />
      <div className="mb-5 text-center">
        <div
          className="animate-[waon-title-in_700ms_ease-out] text-2xl text-clay"
          key={track.videoId}
        >
          {track.title}
        </div>
        <div className="mt-1 text-sm uppercase tracking-[0.2em] text-sage/80">{track.artist}</div>
      </div>

      <input
        aria-label="Seek"
        className="w-full accent-[#BC9982]"
        max={Math.max(duration, 0)}
        min="0"
        onChange={handleSeek}
        type="range"
        value={Math.min(currentTime, duration || currentTime)}
      />

      <div className="mt-2 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-sage/65">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button aria-label="Previous" className="rounded-full p-2 text-clay transition hover:bg-white/5" onClick={onPrevious} type="button">
          <FiSkipBack />
        </button>
        <button
          aria-label={isPlaying ? "Pause" : "Play"}
          className="rounded-full border border-clay/15 p-4 text-clay transition hover:bg-white/5"
          onClick={togglePlayback}
          type="button"
        >
          {isPlaying ? <FiPause /> : <FiPlay />}
        </button>
        <button aria-label="Next" className="rounded-full p-2 text-clay transition hover:bg-white/5" onClick={onNext} type="button">
          <FiSkipForward />
        </button>
      </div>

      <label className="mt-5 flex items-center gap-3 text-sage/80">
        <FiVolume2 />
        <input
          aria-label="Volume"
          className="w-full accent-[#98A7A6]"
          max="100"
          min="0"
          onChange={(event) => setVolume(Number(event.target.value))}
          type="range"
          value={volume}
        />
      </label>
    </section>
  );
}
