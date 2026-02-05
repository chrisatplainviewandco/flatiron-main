"use client";

import { useVideoAutoplay } from '../hooks/useVideoAutoplay';
import Button from './shared/Button';

interface HeroFooterSectionProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function HeroFooterSection({
  title = "We are the fastest lender in real estate.",
  subtitle = "With 25 years in the industry, we will grow your real estate business. Get an immediate response today.",
  ctaText,
  ctaHref = "/contact"
}: HeroFooterSectionProps) {
  const videoRef = useVideoAutoplay();

  return (
    <section className="relative w-full h-150 overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/hero-footer.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/40" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center px-20 text-center">
        <h2 className="text-[72px] font-medium text-white leading-[1.2] tracking-[-0.02em] mb-6">
          {title}
        </h2>
        <p className="text-base font-normal text-white leading-[1.5] tracking-[-0.02em] max-w-3xl">
          {subtitle}
        </p>
        {ctaText && (
          <div className="mt-8">
            <Button variant="primary" size="lg" href={ctaHref}>
              {ctaText}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
