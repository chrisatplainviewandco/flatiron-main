interface GradientOverlayProps {
  className?: string;
}

/**
 * Bottom-to-top gradient overlay for hero sections
 * Provides text contrast at bottom while keeping top transparent
 */
export default function GradientOverlay({ className = "" }: GradientOverlayProps) {
  return (
    <div
      className={`absolute top-0 left-0 w-full h-full bg-linear-to-t from-black/95 via-black/50 to-transparent ${className}`}
      aria-hidden="true"
    />
  );
}
