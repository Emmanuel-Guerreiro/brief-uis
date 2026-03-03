"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type UseAudioPlayerOptions = {
  src: string;
  onPlay?: () => void;
  onPause?: () => void;
};

export function useAudioPlayer({ src, onPlay, onPause }: UseAudioPlayerOptions) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  // Lazily create the Audio element on the client
  useEffect(() => {
    if (typeof window === "undefined") return;

    const audio = new Audio(src);
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
      setIsReady(true);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
      onPause?.();
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      audioRef.current = null;
    };
  }, [src, onPause]);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        onPlay?.();
      })
      .catch(() => {
        // Swallow play() errors (autoplay policies, etc.)
      });
  }, [onPlay]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
    onPause?.();
  }, [onPause]);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const seekByPercent = useCallback((percent: number) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const clamped = Math.max(0, Math.min(1, percent));
    const nextTime = duration * clamped;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }, [duration]);

  return {
    isReady,
    isPlaying,
    duration,
    currentTime,
    play,
    pause,
    toggle,
    seekByPercent
  };
}

