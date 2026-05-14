import { useEffect, useState } from "react";
import { FiMaximize2, FiMinimize2 } from "react-icons/fi";

export default function FullscreenButton() {
  const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement));

  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  const toggleFullscreen = async (event) => {
    event.stopPropagation();

    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen?.();
      return;
    }

    await document.exitFullscreen?.();
  };

  return (
    <button
      aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
      className="absolute right-4 top-4 z-20 rounded-full border border-white/10 bg-black/15 p-2 text-clay backdrop-blur-md transition hover:bg-black/25"
      onClick={toggleFullscreen}
      type="button"
    >
      {isFullscreen ? <FiMinimize2 size={16} /> : <FiMaximize2 size={16} />}
    </button>
  );
}
