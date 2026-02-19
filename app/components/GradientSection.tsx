import { ReactNode } from "react";

interface GradientSectionProps {
  children: ReactNode;
}

/**
 * Reusable layout wrapper for page sections
 * - Applies a subtle vertical gradient from white to light gray
 * - Groups related content components visually
 * - Used throughout page to separate content zones
 */
export default function GradientSection({ children }: GradientSectionProps) {
  return (
    <div
      style={{
        // Gradient: top (white #FFFFFF) → bottom (light gray #F6F6F6)
        background: "linear-gradient(180deg, #FFFFFF 0%, #F6F6F6 100%)",
      }}
    >
      {children}
    </div>
  );
}
