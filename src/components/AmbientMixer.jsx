import { useRef, useState } from "react";
import { Howl } from "howler";
import { AMBIENT_SOURCES } from "../lib/ambient";

function createInitialState() {
  return Object.entries(AMBIENT_SOURCES).reduce((state, [key, source]) => {
    state[key] = { enabled: false, volume: source.defaultVolume };
    return state;
  }, {});
}

export default function AmbientMixer() {
  const [channels, setChannels] = useState(createInitialState);
  const howlMapRef = useRef({});

  const ensureHowl = (key) => {
    if (howlMapRef.current[key]) {
      return howlMapRef.current[key];
    }

    const source = AMBIENT_SOURCES[key];
    const howl = new Howl({
      src: [source.url],
      html5: true,
      loop: true,
      volume: channels[key].volume
    });

    howlMapRef.current[key] = howl;
    return howl;
  };

  const toggleChannel = (key) => {
    const howl = ensureHowl(key);

    setChannels((current) => {
      const enabled = !current[key].enabled;

      if (enabled) {
        howl.play();
      } else {
        howl.pause();
      }

      return {
        ...current,
        [key]: { ...current[key], enabled }
      };
    });
  };

  const updateVolume = (key, rawValue) => {
    const nextVolume = Number(rawValue) / 100;

    setChannels((current) => ({
      ...current,
      [key]: { ...current[key], volume: nextVolume }
    }));

    howlMapRef.current[key]?.volume(nextVolume);
  };

  return (
    <section className="w-full rounded-[1.5rem] border border-clay/10 bg-white/[0.03] p-4">
      <div className="space-y-3">
        {Object.entries(AMBIENT_SOURCES).map(([key, source]) => (
          <div className="flex items-center gap-3" key={key}>
            <button
              aria-label={source.label}
              className={`rounded-full px-3 py-1 text-sm transition ${
                channels[key].enabled ? "bg-clay/20 text-clay" : "bg-white/[0.04] text-sage"
              }`}
              onClick={() => toggleChannel(key)}
              type="button"
            >
              {source.label}
            </button>
            <input
              aria-label={`${source.label} volume`}
              className="w-full accent-[#98A7A6]"
              max="100"
              min="0"
              onChange={(event) => updateVolume(key, event.target.value)}
              type="range"
              value={Math.round(channels[key].volume * 100)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
