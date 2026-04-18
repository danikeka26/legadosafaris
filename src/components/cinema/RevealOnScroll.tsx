import { useEffect, useRef, type ReactNode, type CSSProperties, type ElementType } from "react";

interface RevealOnScrollProps {
  children: ReactNode;
  /** Stagger delay in ms */
  delay?: number;
  /** Trigger threshold (0–1) */
  threshold?: number;
  /** Optional className */
  className?: string;
  /** Inline styles */
  style?: CSSProperties;
  /** Render as element (default div) */
  as?: ElementType;
}

/**
 * Wraps children with a blur-to-sharp + fade-up reveal triggered on scroll.
 * Uses CSS via the [data-reveal] selector in styles.css for performance.
 */
const RevealOnScroll = ({
  children,
  delay = 0,
  threshold = 0.15,
  className = "",
  style,
  as = "div",
}: RevealOnScrollProps) => {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.setAttribute("data-reveal", "true");
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.setTimeout(() => {
              el.setAttribute("data-reveal", "true");
            }, delay);
            obs.unobserve(el);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay, threshold]);

  const Tag = as as any;
  return (
    <Tag ref={ref as any} data-reveal="false" className={className} style={style}>
      {children}
    </Tag>
  );
};

export default RevealOnScroll;
