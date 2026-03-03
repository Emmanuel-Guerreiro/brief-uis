"use client";

import { useMemo } from "react";
import { useAudioPlayer } from "../../../features/media/use-audio-player";

type JimmyAudioPlayerProps = {
  src: string;
  label: string;
  isActive?: boolean;
  onPlayExclusive?: () => void;
};

export function JimmyAudioPlayer({
  src,
  label,
  isActive = true,
  onPlayExclusive
}: JimmyAudioPlayerProps) {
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
    <div className="mt-3 flex items-center gap-4 rounded-full border border-stroke bg-card/80 px-4 py-3 shadow-md">
      <button
        type="button"
        onClick={() => (isPlaying ? pause() : toggle())}
        className={
          "flex h-12 w-12 items-center justify-center rounded-full text-base font-semibold text-white shadow-md transition-transform duration-200 " +
          (isPlaying ? "bg-accent scale-95" : "bg-ink scale-100 hover:scale-105")
        }
        aria-label={isPlaying ? "Pause preview" : "Play preview"}
      >
        {isPlaying ? "❚❚" : "▶"}
      </button>

      <div className="flex-1 space-y-1">
        <div className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
          {label}
        </div>
        <div
          className="relative flex h-3 w-full cursor-pointer items-center rounded-full bg-stroke/40 px-1"
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const percent = rect.width ? x / rect.width : 0;
            seekByPercent(percent);
          }}
        >
          <div className="h-1.5 w-full rounded-full bg-stroke/60">
            <div
              className="h-1.5 rounded-full bg-accent"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
        <div className="flex justify-between text-[11px] font-medium text-ink-soft/80">
          <span>{formatTime(currentTime)}</span>
          <span>{isReady ? formatTime(duration) : "Loading…"}</span>
        </div>
      </div>
    </div>
  );
}

