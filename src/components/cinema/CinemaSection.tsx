import type { ReactNode, CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface CinemaSectionProps {
  children: ReactNode;
  /** Background image URL — gets gradient overlay */
  backgroundImage?: string;
  /** Background gradient (instead of/in addition to image) */
  gradient?: "night" | "sunset" | "ember" | "none";
  /** Vertical padding scale */
  padding?: "sm" | "md" | "lg" | "xl";
  className?: string;
  ariaLabelledBy?: string;
  id?: string;
  style?: CSSProperties;
}

const paddingMap = {
  sm: "py-16",
  md: "py-24",
  lg: "py-28 md:py-36",
  xl: "py-32 md:py-44",
};

/**
 * Full-bleed cinematic dark section with optional bg image, gradient overlay,
 * and ambient depth.
 */
const CinemaSection = ({
  children,
  backgroundImage,
  gradient = "night",
  padding = "lg",
  className,
  ariaLabelledBy,
  id,
  style,
}: CinemaSectionProps) => {
  const gradientClass =
    gradient === "night"
      ? "bg-cinema-night"
      : gradient === "sunset"
        ? "bg-cinema-sunset"
        : gradient === "ember"
          ? "bg-cinema-ember"
          : "";

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        "cinema-section relative overflow-hidden",
        paddingMap[padding],
        !backgroundImage && gradientClass,
        className
      )}
      style={style}
    >
      {backgroundImage && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
            style={{ backgroundImage: `url(${backgroundImage})` }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />
        </>
      )}
      <div className="relative z-10">{children}</div>
    </section>
  );
};

export default CinemaSection;
