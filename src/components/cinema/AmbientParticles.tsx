import { useMemo } from "react";

interface AmbientParticlesProps {
  count?: number;
  className?: string;
}

/**
 * Lightweight CSS-only drifting dust motes. Pure decoration.
 * Uses deterministic seeding so SSR and client output match (no hydration mismatch).
 */
const AmbientParticles = ({ count = 18, className = "" }: AmbientParticlesProps) => {
  const particles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      // Deterministic pseudo-random based on index — SSR-safe
      const seed = (i * 9301 + 49297) % 233280;
      const r = seed / 233280;
      const r2 = ((i * 4567 + 12345) % 100) / 100;
      const r3 = ((i * 7919 + 31) % 100) / 100;
      return {
        left: `${r * 100}%`,
        size: 1 + r2 * 2.5,
        delay: r3 * 18,
        duration: 14 + r2 * 10,
        opacity: 0.3 + r * 0.4,
      };
    });
  }, [count]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full animate-drift"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            opacity: p.opacity,
            background: "var(--color-safari-gold)",
            boxShadow: `0 0 ${p.size * 3}px var(--cinema-glow)`,
          }}
        />
      ))}
    </div>
  );
};

export default AmbientParticles;
