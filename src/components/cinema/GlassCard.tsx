import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  intensity?: "soft" | "strong";
  glow?: boolean;
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, intensity = "soft", glow = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          intensity === "strong" ? "glass-panel-strong" : "glass-panel",
          "rounded-2xl",
          glow && "glow-hover",
          className
        )}
        {...props}
      />
    );
  }
);
GlassCard.displayName = "GlassCard";
export default GlassCard;
