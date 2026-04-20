import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Headphones, VolumeX } from "lucide-react";

/**
 * Ambient safari soundscape generated with WebAudio (no asset deps).
 * Layered: low pink-noise wind + high-pass cricket-band noise + occasional low rumble.
 * - Default OFF (autoplay policy + WCAG/UX best practice)
 * - User must click to enable; volume fades in
 * - Disabled entirely under prefers-reduced-motion
 */
interface Props {
  className?: string;
}

const AmbientSoundscape = ({ className = "" }: Props) => {
  const [enabled, setEnabled] = useState(false);
  const [supported, setSupported] = useState(true);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const nodesRef = useRef<{ stop: () => void } | null>(null);

  // Reduced motion → hide entirely
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSupported(false);
    }
    if (typeof window.AudioContext === "undefined" && typeof (window as any).webkitAudioContext === "undefined") {
      setSupported(false);
    }
  }, []);

  const start = async () => {
    try {
      const Ctx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx: AudioContext = new Ctx();
      ctxRef.current = ctx;

      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      masterRef.current = master;

      // --- Wind: pink noise through low-pass filter ---
      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        // Simple pink-noise filter
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.96300 * b1 + white * 0.2965164;
        b2 = 0.57000 * b2 + white * 1.0526913;
        data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.15;
      }

      // Wind layer
      const wind = ctx.createBufferSource();
      wind.buffer = noiseBuffer;
      wind.loop = true;
      const windFilter = ctx.createBiquadFilter();
      windFilter.type = "lowpass";
      windFilter.frequency.value = 380;
      const windGain = ctx.createGain();
      windGain.gain.value = 0.55;
      wind.connect(windFilter).connect(windGain).connect(master);
      wind.start();

      // Slow LFO modulating wind volume for breath effect
      const windLFO = ctx.createOscillator();
      windLFO.frequency.value = 0.08;
      const windLFOGain = ctx.createGain();
      windLFOGain.gain.value = 0.25;
      windLFO.connect(windLFOGain).connect(windGain.gain);
      windLFO.start();

      // Cricket layer — noise through narrow band-pass
      const cricket = ctx.createBufferSource();
      cricket.buffer = noiseBuffer;
      cricket.loop = true;
      const cricketBP = ctx.createBiquadFilter();
      cricketBP.type = "bandpass";
      cricketBP.frequency.value = 4500;
      cricketBP.Q.value = 18;
      const cricketGain = ctx.createGain();
      cricketGain.gain.value = 0.045;
      cricket.connect(cricketBP).connect(cricketGain).connect(master);
      cricket.start();

      // Occasional low rumble (distant roar suggestion)
      const rumble = ctx.createOscillator();
      rumble.type = "sine";
      rumble.frequency.value = 55;
      const rumbleGain = ctx.createGain();
      rumbleGain.gain.value = 0;
      rumble.connect(rumbleGain).connect(master);
      rumble.start();

      // Slow rumble amplitude oscillation
      const rumbleLFO = ctx.createOscillator();
      rumbleLFO.frequency.value = 0.05;
      const rumbleLFOGain = ctx.createGain();
      rumbleLFOGain.gain.value = 0.04;
      rumbleLFO.connect(rumbleLFOGain).connect(rumbleGain.gain);
      rumbleLFO.start();

      // Fade master in
      const now = ctx.currentTime;
      master.gain.linearRampToValueAtTime(0.18, now + 1.5);

      nodesRef.current = {
        stop: () => {
          try {
            const t = ctx.currentTime;
            master.gain.cancelScheduledValues(t);
            master.gain.linearRampToValueAtTime(0, t + 0.4);
            setTimeout(() => {
              wind.stop();
              cricket.stop();
              rumble.stop();
              windLFO.stop();
              rumbleLFO.stop();
              ctx.close();
            }, 500);
          } catch {
            /* noop */
          }
        },
      };
    } catch (e) {
      console.warn("Ambient soundscape failed to start:", e);
      setSupported(false);
    }
  };

  const toggle = async () => {
    if (!enabled) {
      await start();
      setEnabled(true);
    } else {
      nodesRef.current?.stop();
      nodesRef.current = null;
      ctxRef.current = null;
      setEnabled(false);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      nodesRef.current?.stop();
    };
  }, []);

  if (!supported) return null;

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.7 }}
      onClick={toggle}
      className={`glass-panel-strong text-white p-3 rounded-full hover:scale-110 transition-transform focus-ring-cinema ${className}`}
      aria-label={enabled ? "Mute ambient safari soundscape" : "Play ambient safari soundscape"}
      aria-pressed={enabled}
      title={enabled ? "Mute ambience" : "Play ambience"}
    >
      {enabled ? (
        <Headphones className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
      ) : (
        <Headphones className="h-4 w-4 md:h-5 md:w-5 opacity-60" aria-hidden="true" />
      )}
    </motion.button>
  );
};

export default AmbientSoundscape;
