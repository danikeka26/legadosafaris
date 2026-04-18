import { useEffect, useRef, type ReactNode } from "react";

interface ParallaxLayerProps {
  children: ReactNode;
  /** Negative = moves slower than scroll (background); Positive = moves faster (foreground). Range typically -0.4 to 0.4. */
  speed?: number;
  className?: string;
}

/**
 * Lightweight scroll-driven parallax. Uses transform only, listens to scroll
 * with rAF throttling. Skipped when prefers-reduced-motion.
 */
const ParallaxLayer = ({ children, speed = -0.2, className = "" }: ParallaxLayerProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let inView = false;

    const update = () => {
      frame = 0;
      if (!el || !inView) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      // progress: 0 when element is just below viewport, 1 when just above
      const progress = (viewportH - rect.top) / (viewportH + rect.height);
      const offset = (progress - 0.5) * 100 * speed;
      el.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => (inView = e.isIntersecting)),
      { threshold: 0 }
    );
    obs.observe(el);

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      obs.disconnect();
    };
  }, [speed]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
};

export default ParallaxLayer;
