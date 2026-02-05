/**
 * Decorative accent element with optional eyebrow text
 * - Small blue pill used for visual separation and emphasis
 * - Primary brand color (#0066FF)
 * - Dimensions: 48px wide × 8px tall
 * - Optional eyebrow text (12px, semibold, uppercase, tracking-wide)
 */

interface AccentPillProps {
  eyebrow?: string;
  eyebrowMargin?: 'mb-4' | 'mb-6' | 'mb-8';
}

export default function AccentPill({
  eyebrow,
  eyebrowMargin = 'mb-8'
}: AccentPillProps) {
  return (
    <div>
      <div className="w-12 h-2 bg-[#0066FF] rounded-full mb-10"></div>
      {eyebrow && (
        <p className={`text-xs font-semibold uppercase text-black tracking-wide ${eyebrowMargin}`}>
          {eyebrow}
        </p>
      )}
    </div>
  );
}
