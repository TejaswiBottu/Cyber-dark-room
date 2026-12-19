"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Ambient audio toggle — pure WebAudio luxury dark pad
 * (A1 root + minor third + fifth + shimmer, slow detune drift).
 * Opt-in only; no audio files.
 */
export function AudioToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => {
      // teardown on unmount
      try { ctxRef.current?.close(); } catch { /* ignore */ }
    };
  }, []);

  const toggle = () => {
    const next = !on;
    setOn(next);
    try {
      if (next) {
        if (!ctxRef.current) {
          const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          if (!AC) return;
          const ctx = new AC();
          const gain = ctx.createGain();
          gain.gain.value = 0;
          gain.connect(ctx.destination);
          const mk = (type: OscillatorType, freq: number, vol: number, detune = 0) => {
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = type; o.frequency.value = freq; o.detune.value = detune;
            g.gain.value = vol;
            o.connect(g); g.connect(gain); o.start();
            return o;
          };
          /* luxury dark pad: A1 root + minor third (C2) + fifth (E2) + high shimmer */
          mk("sine", 55, 0.40); mk("sine", 55, 0.30, 8); mk("sine", 65.4, 0.18); mk("sine", 82.4, 0.16); mk("triangle", 110, 0.07, -6);
          const driftOsc = mk("sine", 55, 0.0);
          const driftLfo = ctx.createOscillator(), driftG = ctx.createGain();
          driftLfo.frequency.value = 0.05; driftG.gain.value = 6;
          driftLfo.connect(driftG); driftG.connect(driftOsc.detune); driftLfo.start();
          const len = ctx.sampleRate * 2;
          const buf = ctx.createBuffer(1, len, ctx.sampleRate);
          const d = buf.getChannelData(0);
          for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
          const nb = ctx.createBufferSource();
          nb.buffer = buf; nb.loop = true;
          const nf = ctx.createBiquadFilter(); nf.type = "lowpass"; nf.frequency.value = 260; nf.Q.value = 0.35;
          const ng = ctx.createGain(); ng.gain.value = 0.035;
          nb.connect(nf); nf.connect(ng); ng.connect(gain); nb.start();
          const lfo = ctx.createOscillator(), lg = ctx.createGain();
          lfo.frequency.value = 0.07; lg.gain.value = 0.015;
          lfo.connect(lg); lg.connect(gain.gain); lfo.start();
          ctxRef.current = ctx;
          gainRef.current = gain;
        }
        const ctx = ctxRef.current, gain = gainRef.current;
        if (!ctx || !gain) return;
        if (ctx.state === "suspended") void ctx.resume();
        gain.gain.cancelScheduledValues(ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 1.2);
      } else {
        const ctx = ctxRef.current, gain = gainRef.current;
        if (!ctx || !gain) return;
        gain.gain.cancelScheduledValues(ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
      }
    } catch { /* audio unavailable — stay silent */ }
  };

  return (
    <button
      className={`audio-toggle${on ? " on" : ""}`}
      aria-pressed={on ? "true" : "false"}
      aria-label="Toggle ambient sound"
      onClick={toggle}
    >
      <span className="a-eq" aria-hidden="true"><i /><i /><i /><i /></span>
      <span>{on ? "Audio: on" : "Audio: off"}</span>
    </button>
  );
}
