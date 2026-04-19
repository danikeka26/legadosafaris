import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

interface StickyBookCTAProps {
  /** Visible label, e.g. "Book this experience" */
  label: string;
  /** Sub-label shown on larger screens (price, duration, etc.) */
  subLabel?: string;
  /** TanStack Link href */
  to: string;
  /** Optional params for typed routes */
  params?: Record<string, string>;
  /** CTA button text */
  ctaText: string;
  /** Pixels of scroll past which the bar appears (default 600 = past hero) */
  appearAfter?: number;
}

/**
 * Sticky bottom-of-screen "Book this experience" bar.
 * Slides up after the user scrolls past the hero. Respects reduced motion.
 */
const StickyBookCTA = ({
  label,
  subLabel,
  to,
  params,
  ctaText,
  appearAfter = 600,
}: StickyBookCTAProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setVisible(window.scrollY > appearAfter);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [appearAfter]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:px-6 sm:pb-6 pointer-events-none transition-all duration-500 ease-out motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-full opacity-0 motion-reduce:opacity-0"
      }`}
      aria-hidden={!visible}
    >
      <div
        className="pointer-events-auto mx-auto max-w-3xl glass-panel-strong rounded-full pl-5 pr-2 py-2 sm:pl-6 sm:pr-3 flex items-center gap-3 shadow-cinema"
        role="region"
        aria-label="Quick booking"
      >
        <div className="flex-1 min-w-0">
          <p className="text-white text-sm sm:text-base font-semibold truncate leading-tight">
            {label}
          </p>
          {subLabel && (
            <p className="text-white/65 text-[11px] sm:text-xs truncate leading-tight mt-0.5">
              {subLabel}
            </p>
          )}
        </div>
        <Link
          to={to}
          params={params as never}
          className="shrink-0 inline-flex items-center gap-2 bg-safari-gradient text-white text-sm font-semibold tracking-wide rounded-full px-5 sm:px-6 py-3 sm:py-3.5 shadow-glow-gold hover:scale-[1.03] transition-transform focus-ring-cinema"
        >
          {ctaText}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};

export default StickyBookCTA;
