import React from 'react';
import Image from 'next/image';
import Card from './Card';

interface ImageCardProps {
  image: string;
  imageAlt: string;
  imageHeight?: string;
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const ImageCard: React.FC<ImageCardProps> = ({
  image,
  imageAlt,
  imageHeight = 'h-64',
  children,
  className = '',
  padding = 'md',
}) => {
  return (
    <Card padding="none" className={className}>
      {/* Image */}
      <div className={`relative w-full ${imageHeight} overflow-hidden rounded-t-xl`}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className={padding === 'none' ? '' : `p-${padding === 'sm' ? '4' : padding === 'md' ? '6' : '8'}`}>
        {children}
      </div>
    </Card>
  );
};

export default ImageCard;
