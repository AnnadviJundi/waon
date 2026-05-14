import { AMBIENT_SOURCES } from "../lib/ambient";

export default function AmbientMixer() {
  return (
    <section className="w-full rounded-[1.5rem] border border-clay/10 bg-white/[0.03] p-4">
      <div className="space-y-3">
        {Object.entries(AMBIENT_SOURCES).map(([key, source]) => (
          <div className="flex items-center gap-3" key={key}>
            <button
              aria-label={source.label}
              className="rounded-full bg-white/[0.04] px-3 py-1 text-sm text-sage transition"
              type="button"
            >
              {source.label}
            </button>
            <input
              aria-label={`${source.label} volume`}
              className="w-full accent-[#98A7A6]"
              defaultValue={Math.round(source.defaultVolume * 100)}
              max="100"
              min="0"
              type="range"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
