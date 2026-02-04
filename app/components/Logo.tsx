import Image from "next/image";

interface LogoProps {
  className?: string;
  variant?: 'white' | 'black';
}

export default function Logo({ className = "", variant = 'white' }: LogoProps) {
  const iconSrc = variant === 'black' ? '/logo-icon-black.svg' : '/logo-icon-white.svg';
  const textSrc = variant === 'black' ? '/logo-text-black.svg' : '/logo-text-white.svg';

  return (
    <a href="#home" className={`flex items-center gap-2 ${className}`}>
      <Image
        src={iconSrc}
        alt="Flatiron icon"
        width={24}
        height={22}
        className="h-[22px] w-auto transition-opacity duration-300"
      />
      <Image
        src={textSrc}
        alt="FLATIRON"
        width={120}
        height={17}
        className="h-[17px] w-auto transition-opacity duration-300"
      />
    </a>
  );
}
