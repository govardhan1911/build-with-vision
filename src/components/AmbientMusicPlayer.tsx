"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

// Soft ambient chord progression (Cmaj9 -> Am9 -> Fmaj9 -> G6)
const CHORDS: number[][] = [
  [130.81, 196.0, 246.94, 293.66, 329.63],
  [110.0, 164.81, 246.94, 261.63, 329.63],
  [87.31, 130.81, 174.61, 220.0, 261.63],
  [98.0, 146.83, 196.0, 246.94, 329.63],
];

function playChord(
  ctx: AudioContext,
  destination: AudioNode,
  freqs: number[]
) {
  const now = ctx.currentTime;
  const duration = 5.2;

  freqs.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = i % 2 === 0 ? "sine" : "triangle";
    osc.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(750, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.035 / freqs.length, now + 1.4);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(destination);

    osc.start(now);
    osc.stop(now + duration + 0.1);
  });
}

export function AmbientMusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const userToggledRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const chordIndexRef = useRef(0);

  const stopAudio = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (audioCtxRef.current && masterGainRef.current) {
      const ctx = audioCtxRef.current;
      const master = masterGainRef.current;
      try {
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
      } catch {
        // Ignore if context is already closed
      }
    }
    setIsPlaying(false);
  };

  const startAudio = useCallback(async (): Promise<boolean> => {
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextClass) return false;

      if (!audioCtxRef.current) {
        const ctx = new AudioContextClass();
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.85, ctx.currentTime);
        master.connect(ctx.destination);
        audioCtxRef.current = ctx;
        masterGainRef.current = master;
      }

      const ctx = audioCtxRef.current;
      const master = masterGainRef.current!;

      if (ctx.state === "suspended") {
        await ctx.resume();
      }

      if (ctx.state !== "running") {
        return false;
      }

      master.gain.setTargetAtTime(0.85, ctx.currentTime, 0.25);

      if (!intervalRef.current) {
        playChord(ctx, master, CHORDS[chordIndexRef.current % CHORDS.length]);
        chordIndexRef.current += 1;

        intervalRef.current = setInterval(() => {
          if (audioCtxRef.current && masterGainRef.current) {
            playChord(
              audioCtxRef.current,
              masterGainRef.current,
              CHORDS[chordIndexRef.current % CHORDS.length]
            );
            chordIndexRef.current += 1;
          }
        }, 4200);
      }

      setIsPlaying(true);
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    // Attempt autoplay; if browser blocks unmuted audio before interaction,
    // start smoothly on the visitor's first interaction unless they turned it off.
    const tryAutoplay = async () => {
      if (userToggledRef.current) return;
      const started = await startAudio();
      if (started) {
        removeUnlockListeners();
      }
    };

    const handleFirstInteraction = () => {
      if (userToggledRef.current) {
        removeUnlockListeners();
        return;
      }
      void tryAutoplay();
    };

    const removeUnlockListeners = () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };

    void tryAutoplay();
    window.addEventListener("pointerdown", handleFirstInteraction, {
      passive: true,
    });
    window.addEventListener("keydown", handleFirstInteraction, {
      passive: true,
    });

    return () => {
      removeUnlockListeners();
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, [startAudio]);

  const handleToggle = async () => {
    userToggledRef.current = true;
    if (isPlaying) {
      stopAudio();
    } else {
      await startAudio();
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? "Turn background music off" : "Turn background music on"}
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-slate-700/80 bg-[#070d1f]/90 px-4 py-2.5 text-xs font-semibold text-slate-200 shadow-xl shadow-blue-950/50 backdrop-blur-xl transition-all hover:border-blue-500/60 hover:text-white sm:bottom-7 sm:left-7"
    >
      {isPlaying ? (
        <>
          <Volume2 className="h-4 w-4 text-cyan-400" />
          <span>Music: On</span>
          <span className="flex items-end gap-0.5" aria-hidden="true">
            <span className="h-2.5 w-0.5 animate-pulse rounded-full bg-cyan-400" />
            <span className="h-3.5 w-0.5 animate-pulse rounded-full bg-blue-400 [animation-delay:150ms]" />
            <span className="h-2 w-0.5 animate-pulse rounded-full bg-purple-400 [animation-delay:300ms]" />
          </span>
        </>
      ) : (
        <>
          <VolumeX className="h-4 w-4 text-slate-400" />
          <span>Music: Off</span>
        </>
      )}
    </button>
  );
}
