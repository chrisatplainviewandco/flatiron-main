import Image from "next/image";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <a href="#home" className={`flex items-center gap-2 ${className}`}>
      <Image
        src="/logo-icon-white.svg"
        alt="Flatiron icon"
        width={24}
        height={22}
        className="h-[22px] w-auto"
      />
      <Image
        src="/logo-text-white.svg"
        alt="FLATIRON"
        width={120}
        height={17}
        className="h-[17px] w-auto"
      />
    </a>
  );
}
