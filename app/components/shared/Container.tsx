import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'container' | 'narrow' | 'wide';
}

const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  maxWidth = 'container',
}) => {
  const maxWidthStyles = {
    container: 'max-w-[1440px]',
    narrow: 'max-w-[1200px]',
    wide: 'max-w-[1600px]',
  };

  return (
    <div className={`${maxWidthStyles[maxWidth]} mx-auto px-4 md:px-8 lg:px-20 ${className}`.trim()}>
      {children}
    </div>
  );
};

export default Container;
