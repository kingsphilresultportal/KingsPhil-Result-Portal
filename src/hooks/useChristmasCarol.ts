import { useCallback, useEffect, useRef, useState } from 'react';

const G4 = 392.0;
const A4 = 440.0;
const B4 = 493.88;
const C5 = 523.25;
const D5 = 587.33;
const E5 = 659.25;
const F5 = 698.46;
const G5 = 783.99;

// Complete Full-Length Jingle Bells Carol (Verse + Full Chorus)
const FULL_CAROL: ReadonlyArray<readonly [number, number]> = [
  // Verse: Dashing through the snow...
  [G4, 0.28], [E5, 0.28], [D5, 0.28], [C5, 0.28], [G4, 0.84],
  [G4, 0.28], [E5, 0.28], [D5, 0.28], [C5, 0.28], [A4, 0.84],
  [A4, 0.28], [F5, 0.28], [E5, 0.28], [D5, 0.28], [B4, 0.84],
  [G5, 0.28], [G5, 0.28], [F5, 0.28], [D5, 0.28], [E5, 0.84],
  [G4, 0.28], [E5, 0.28], [D5, 0.28], [C5, 0.28], [G4, 0.84],
  [G4, 0.28], [E5, 0.28], [D5, 0.28], [C5, 0.28], [A4, 0.84],
  [A4, 0.28], [F5, 0.28], [E5, 0.28], [D5, 0.28], [G5, 0.28], [G5, 0.28], [G5, 0.28], [G5, 0.28],
  [A4, 0.28], [G5, 0.28], [F5, 0.28], [D5, 0.28], [C5, 0.84],
  // Chorus: Jingle bells, jingle bells...
  [E5, 0.28], [E5, 0.28], [E5, 0.56], [E5, 0.28], [E5, 0.28], [E5, 0.56],
  [E5, 0.28], [G5, 0.28], [C5, 0.42], [D5, 0.14], [E5, 1.0],
  [F5, 0.28], [F5, 0.28], [F5, 0.42], [F5, 0.14], [F5, 0.28], [E5, 0.28], [E5, 0.28], [E5, 0.28],
  [E5, 0.28], [D5, 0.28], [D5, 0.28], [E5, 0.28], [D5, 0.56], [G5, 0.56],
  [E5, 0.28], [E5, 0.28], [E5, 0.56], [E5, 0.28], [E5, 0.28], [E5, 0.56],
  [E5, 0.28], [G5, 0.28], [C5, 0.42], [D5, 0.14], [E5, 1.0],
  [F5, 0.28], [F5, 0.28], [F5, 0.42], [F5, 0.14], [F5, 0.28], [E5, 0.28], [E5, 0.28], [E5, 0.28],
  [G5, 0.28], [G5, 0.28], [F5, 0.28], [D5, 0.28], [C5, 1.1],
];

type WebkitWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

export function useChristmasCarol() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const playingRef = useRef(false);

  const playMelodyLoop = useCallback((idx = 0) => {
    const ctx = audioCtxRef.current;
    if (!playingRef.current || !ctx) return;

    const [freq, dur] = FULL_CAROL[idx];
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.value = freq;
    osc2.type = 'sine';
    osc2.frequency.value = freq * 2;

    gain.gain.setValueAtTime(0.07, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc2.start();
    osc.stop(ctx.currentTime + dur);
    osc2.stop(ctx.currentTime + dur);

    timerRef.current = window.setTimeout(() => {
      playMelodyLoop((idx + 1) % FULL_CAROL.length);
    }, dur * 1000 + 40);
  }, []);

  const stopCarol = useCallback(() => {
    playingRef.current = false;
    setIsPlaying(false);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startCarol = useCallback(() => {
    if (playingRef.current) return;
    const AudioCtx = window.AudioContext || (window as WebkitWindow).webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;

    const begin = () => {
      if (playingRef.current) return;
      playingRef.current = true;
      setIsPlaying(true);
      playMelodyLoop(0);
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(begin).catch(() => {
        // Browser requires an explicit user gesture to unlock audio
      });
    } else {
      begin();
    }
  }, [playMelodyLoop]);

  const toggleCarol = useCallback(() => {
    if (playingRef.current) {
      stopCarol();
    } else {
      startCarol();
    }
  }, [startCarol, stopCarol]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      playingRef.current = false;
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  return { isPlaying, toggleCarol };
}
