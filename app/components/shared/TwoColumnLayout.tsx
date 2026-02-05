import React from 'react';

interface TwoColumnLayoutProps {
  left: React.ReactNode;
  right: React.ReactNode;
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  leftWidth?: '1/3' | '1/2' | '2/5';
  className?: string;
}

const TwoColumnLayout: React.FC<TwoColumnLayoutProps> = ({
  left,
  right,
  gap = 'lg',
  leftWidth = '1/2',
  className = '',
}) => {
  const gapStyles = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
    xl: 'gap-12',
  };

  const widthStyles = {
    '1/3': 'md:w-1/3',
    '1/2': 'md:w-1/2',
    '2/5': 'md:w-2/5',
  };

  const rightWidthStyles = {
    '1/3': 'md:w-2/3',
    '1/2': 'md:w-1/2',
    '2/5': 'md:w-3/5',
  };

  return (
    <div className={`flex flex-col md:flex-row ${gapStyles[gap]} ${className}`.trim()}>
      <div className={widthStyles[leftWidth]}>{left}</div>
      <div className={rightWidthStyles[leftWidth]}>{right}</div>
    </div>
  );
};

export default TwoColumnLayout;
