import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface CTALinkProps {
  href: string;
  children: React.ReactNode;
  showIcon?: boolean;
  className?: string;
}

const CTALink: React.FC<CTALinkProps> = ({
  href,
  children,
  showIcon = true,
  className = '',
}) => {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1 text-body-base font-semibold tracking-[-0.02em] leading-[150%] text-primary-blue hover:text-primary-dark-blue transition-colors ${className}`.trim()}
    >
      {children}
      {showIcon && <ChevronRight className="w-4 h-4" />}
    </Link>
  );
};

export default CTALink;
