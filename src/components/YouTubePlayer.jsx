import { FiPlay, FiSkipBack, FiSkipForward, FiVolume2 } from "react-icons/fi";

export default function YouTubePlayer({ track, onNext, onPrevious }) {
  return (
    <section className="w-full max-w-2xl rounded-[2rem] border border-clay/10 bg-white/[0.04] px-6 py-6 backdrop-blur-sm">
      <div className="mb-5 text-center">
        <div className="text-2xl text-clay">{track.title}</div>
        <div className="mt-1 text-sm uppercase tracking-[0.2em] text-sage/80">{track.artist}</div>
      </div>

      <input
        aria-label="Seek"
        className="w-full accent-[#BC9982]"
        defaultValue="0"
        max="100"
        min="0"
        type="range"
      />

      <div className="mt-5 flex items-center justify-center gap-4">
        <button aria-label="Previous" className="rounded-full p-2 text-clay transition hover:bg-white/5" onClick={onPrevious} type="button">
          <FiSkipBack />
        </button>
        <button aria-label="Play" className="rounded-full border border-clay/15 p-4 text-clay transition hover:bg-white/5" type="button">
          <FiPlay />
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
          defaultValue="40"
          max="100"
          min="0"
          type="range"
        />
      </label>
    </section>
  );
}
