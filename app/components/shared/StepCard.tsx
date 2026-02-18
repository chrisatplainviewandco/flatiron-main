import React from 'react';
import Card from './Card';

interface StepCardProps {
  number: number;
  title: string;
  description: string;
  className?: string;
}

const StepCard: React.FC<StepCardProps> = ({
  number,
  title,
  description,
  className = '',
}) => {
  return (
    <Card padding="md" className={className}>
      <div className="flex items-start gap-4">
        <div className="w-8 h-8 bg-primary-dark-blue rounded-full flex items-center justify-center shrink-0">
          <span className="text-neutral-white text-body-sm font-semibold">
            {number}
          </span>
        </div>
        <div>
          <h3 className="text-display-sm font-medium text-neutral-black leading-[120%] tracking-[-0.02em] mb-2">
            {title}
          </h3>
          <p className="text-body-md text-neutral-gray-700 leading-[1.5] tracking-[-0.02em]">
            {description}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default StepCard;
