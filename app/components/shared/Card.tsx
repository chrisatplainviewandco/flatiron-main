import React from 'react';

type CardVariant = 'default' | 'accent' | 'bordered';

interface CardProps {
  variant?: CardVariant;
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const Card: React.FC<CardProps> = ({
  variant = 'default',
  children,
  className = '',
  padding = 'lg',
}) => {
  const baseStyles = 'bg-neutral-white rounded-xl';

  const variantStyles: Record<CardVariant, string> = {
    default: 'border border-neutral-black/10 shadow-[0_1px_3px_rgba(0,0,0,0.04)]',
    accent: 'border-l-4 border-l-primary-blue border-y border-r border-neutral-black/10 shadow-[0_1px_3px_rgba(0,0,0,0.04)]',
    bordered: 'border-2 border-neutral-gray-200',
  };

  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div className={`${baseStyles} ${variantStyles[variant]} ${paddingStyles[padding]} ${className}`.trim()}>
      {children}
    </div>
  );
};

export default Card;
