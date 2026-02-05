import React from 'react';
import AccentPill from '../AccentPill';

interface SectionHeaderProps {
  eyebrow?: string;
  heading: string | React.ReactNode;
  highlightWords?: string[];
  description?: string;
  showAccentPill?: boolean;
  align?: 'left' | 'center';
  className?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  heading,
  highlightWords = [],
  description,
  showAccentPill = true,
  align = 'left',
  className = '',
}) => {
  const alignmentStyles = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  const processHeading = (headingText: string | React.ReactNode): React.ReactNode => {
    if (typeof headingText !== 'string' || highlightWords.length === 0) {
      return headingText;
    }

    const parts = headingText.split(new RegExp(`(${highlightWords.join('|')})`, 'gi'));

    return parts.map((part, index) => {
      const isHighlighted = highlightWords.some(
        word => word.toLowerCase() === part.toLowerCase()
      );

      return isHighlighted ? (
        <span key={index} className="text-primary-blue">
          {part}
        </span>
      ) : (
        <React.Fragment key={index}>{part}</React.Fragment>
      );
    });
  };

  return (
    <div className={`flex flex-col ${alignmentStyles} ${className}`.trim()}>
      {showAccentPill && (
        <div className="mb-10">
          <AccentPill />
        </div>
      )}

      {eyebrow && (
        <p className="text-xs font-semibold uppercase text-neutral-black tracking-wide mb-8">
          {eyebrow}
        </p>
      )}

      <h2 className="text-[48px] font-medium leading-[1.2] tracking-[-0.02em] text-neutral-black">
        {processHeading(heading)}
      </h2>

      {description && (
        <p className="mt-6 text-base text-neutral-gray-600 leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
