import React from 'react';
import Link from 'next/link';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'frosted';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  href?: string;
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  href,
  children,
  className = '',
  type = 'button',
  onClick,
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-colors rounded-full';

  const variantStyles: Record<ButtonVariant, string> = {
    primary: 'bg-primary-dark-blue text-neutral-white hover:bg-primary-darker-blue',
    secondary: 'border-2 border-white/60 bg-white/5 backdrop-blur-lg text-neutral-white hover:bg-white/10',
    ghost: 'bg-neutral-white text-neutral-black hover:bg-neutral-gray-100',
    frosted: 'border-2 border-white/60 bg-white/5 backdrop-blur-lg text-neutral-white hover:bg-white/10',
  };

  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'px-4 py-2 text-sm min-h-[44px]',
    md: 'px-6 py-3 text-base',
    lg: 'px-6 py-3 text-body-base',
  };

  const widthStyles = fullWidth ? 'w-full' : '';

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyles} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClassName}>
      {children}
    </button>
  );
};

export default Button;
