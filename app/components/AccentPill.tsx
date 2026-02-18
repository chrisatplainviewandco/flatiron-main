/**
 * Decorative accent element with optional eyebrow text
 * - Small blue pill used for visual separation and emphasis
 * - Primary brand color (#0050e6 via bg-primary-blue)
 * - Dimensions: 48px wide × 8px tall
 * - Optional eyebrow text (12px, semibold, uppercase, tracking-wide)
 */

interface AccentPillProps {
  eyebrow?: string;
}

export default function AccentPill({ eyebrow }: AccentPillProps) {
  return (
    <div>
      <div className="w-12 h-2 bg-primary-blue rounded-full mb-8"></div>
      {eyebrow && (
        <p className="text-eyebrow text-neutral-black mb-8">
          {eyebrow}
        </p>
      )}
    </div>
  );
}
