import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
  variant?: 'white' | 'black';
}

/**
 * Logo component with theme variants
 * - Black variant: used on light backgrounds (nav after scroll, footer)
 * - White variant: used on dark backgrounds (nav initial state, hero section)
 * - Composed of two SVGs: icon symbol + text wordmark
 * - Links back to #home for page navigation
 */
export default function Logo({ className = "", variant = 'white' }: LogoProps) {
  // Select SVG files based on theme variant
  const iconSrc = variant === 'black' ? '/logo-icon-black.svg' : '/logo-icon-white.svg';
  const textSrc = variant === 'black' ? '/logo-text-black.svg' : '/logo-text-white.svg';

  return (
    <Link href="/" className={`flex items-center gap-2 h-[27px] ${className}`}>
      {/* Logo Icon: Symbol mark */}
      <Image
        src={iconSrc}
        alt="Flatiron icon"
        width={29}
        height={25}
        className="h-[25px] w-auto transition-opacity duration-300"
      />
      {/* Logo Text: "FLATIRON" wordmark */}
      <Image
        src={textSrc}
        alt="FLATIRON"
        width={155}
        height={22}
        className="hidden lg:block h-[22px] w-auto transition-opacity duration-300"
      />
    </Link>
  );
}
