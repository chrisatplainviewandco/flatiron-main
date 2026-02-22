import React from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import Card from './Card';
import CTALink from './CTALink';

interface ProductCardProps {
  title: string;
  description: string;
  features: string[];
  image: string;
  ctaText?: string;
  ctaHref?: string;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  title,
  description,
  features,
  image,
  ctaText = 'Learn more',
  ctaHref = '#',
  className = '',
}) => {
  return (
    <Card padding="none" className={`overflow-hidden ${className}`.trim()}>
      {/* Product Image */}
      <div className="relative w-full h-70">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* Product Title */}
        <h3 className="text-heading-md font-medium text-neutral-black mb-3">
          {title}
        </h3>

        {/* Description */}
        <p className="text-body-md text-neutral-gray-700 leading-normal mb-6">
          {description}
        </p>

        {/* Feature List: checkmark icon + text */}
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="w-5 h-5 text-primary-blue shrink-0 mt-0.5" />
              <span className="text-body-md text-neutral-black">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA Link */}
        <CTALink href={ctaHref} className="font-semibold">{ctaText}</CTALink>
      </div>
    </Card>
  );
};

export default ProductCard;
