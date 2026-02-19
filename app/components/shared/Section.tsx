import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  paddingY?: 'none' | 'sm' | 'md' | 'lg';
  background?: 'white' | 'gray' | 'navy' | 'transparent' | 'off-white';
  id?: string;
}

const Section: React.FC<SectionProps> = ({
  children,
  className = '',
  paddingY = 'lg',
  background = 'transparent',
  id,
}) => {
  const paddingStyles = {
    none: '',
    sm: 'py-6 lg:py-10',
    md: 'py-10 lg:py-16',
    lg: 'py-12 lg:py-20',
  };

  const backgroundStyles = {
    white: 'bg-neutral-white',
    gray: 'bg-neutral-gray-100',
    navy: 'bg-navy-900',
    transparent: '',
    'off-white': 'bg-off-white',
  };

  return (
    <section id={id} className={`w-full ${paddingStyles[paddingY]} ${backgroundStyles[background]} ${className}`.trim()}>
      {children}
    </section>
  );
};

export default Section;
