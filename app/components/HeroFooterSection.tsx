"use client";

import { useVideoAutoplay } from "../hooks/useVideoAutoplay";
import Button from "./shared/Button";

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
  ctaHref = "/contact",
}: HeroFooterSectionProps) {
  const videoRef = useVideoAutoplay();

  return (
    <section className="relative w-full h-[512px] overflow-hidden">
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
      <div className="relative z-10 h-full flex flex-col justify-center items-center px-8 text-center gap-8">
        <div className="flex flex-col items-center gap-4 max-w-[1200px]">
          <h2 className="text-64 text-white">{title}</h2>
          <p className="text-body-base text-white">{subtitle}</p>
        </div>
        {ctaText && (
          <Button variant="primary" size="md" href={ctaHref} className="h-12 px-6 uppercase font-semibold whitespace-nowrap">
            {ctaText}
          </Button>
        )}
      </div>
    </section>
  );
}
