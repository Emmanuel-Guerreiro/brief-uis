"use client";

import { useMemo } from "react";
import { useAudioPlayer } from "../../../features/media/use-audio-player";

type MaximalistAudioPlayerProps = {
  src: string;
  label: string;
  isActive?: boolean;
  onPlayExclusive?: () => void;
};

export function MaximalistAudioPlayer({
  src,
  label,
  isActive = true,
  onPlayExclusive
}: MaximalistAudioPlayerProps) {
  const {
    isReady,
    isPlaying,
    duration,
    currentTime,
    toggle,
    pause,
    seekByPercent
  } = useAudioPlayer({
    src,
    onPlay: () => {
      if (isActive) {
        onPlayExclusive?.();
      }
    },
    onPause: () => {
      // no-op hook for now; reserved for external coordination if needed
    }
  });

  // If this player is no longer the active one in the pair, force a pause.
  if (!isActive && isPlaying) {
    pause();
  }

  const progressPercent = useMemo(() => {
    if (!duration || !currentTime) return 0;
    return Math.min(100, Math.max(0, (currentTime / duration) * 100));
  }, [currentTime, duration]);

  const formatTime = (value: number) => {
    if (!Number.isFinite(value) || value <= 0) return "0:00";
    const minutes = Math.floor(value / 60);
    const seconds = Math.floor(value % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="mb-4 flex items-center gap-4 border-2 border-stroke bg-bg px-4 py-3 text-ink shadow-card">
      <button
        type="button"
        onClick={() => (isPlaying ? pause() : toggle())}
        className={
          "flex h-11 w-11 items-center justify-center rounded-full border-2 text-xs font-semibold uppercase tracking-[0.16em] transition " +
          (isPlaying
            ? "border-accent bg-accent text-bg"
            : "border-stroke bg-bg text-ink hover:border-accent hover:text-accent")
        }
        aria-label={isPlaying ? "Pause preview" : "Play preview"}
      >
        {isPlaying ? "II" : "▶"}
      </button>

      <div className="flex-1 space-y-1">
        <div className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
          {label}
        </div>
        <div
          className="relative h-2 w-full cursor-pointer rounded-full bg-stroke"
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const percent = rect.width ? x / rect.width : 0;
            seekByPercent(percent);
          }}
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-accent"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] uppercase tracking-[0.16em] text-ink-soft">
          <span>{formatTime(currentTime)}</span>
          <span>{isReady ? formatTime(duration) : "Loading…"}</span>
        </div>
      </div>
    </div>
  );
}

