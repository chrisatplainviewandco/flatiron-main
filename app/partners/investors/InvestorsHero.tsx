"use client";

import { useVideoAutoplay } from "@/app/hooks/useVideoAutoplay";
import Button from "@/app/components/shared/Button";
import GradientOverlay from "@/app/components/shared/GradientOverlay";

export default function InvestorsHero() {
  const videoRef = useVideoAutoplay();
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/videos/investors-hero.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <GradientOverlay />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center px-4 md:px-8 lg:px-16">
        <div className="max-w-container-nav w-full flex flex-col items-center gap-8">
          {/* Heading group */}
          <div className="flex flex-col items-center gap-4">
            <p className="text-body-lg font-medium text-white">FOR INVESTORS</p>
            <h1 className="text-display-2xl text-white max-w-270 text-center">
              Scale your portfolio. Fast.
            </h1>
            <p className="text-body-xl text-white max-w-3xl text-center">
              The direct lender for professional real estate investors. We
              combine the speed of hard money with the reliability of
              institutional capital.
            </p>
          </div>

          {/* CTA Button */}
          <Button
            variant="ghost"
            size="md"
            className="h-12 px-6 uppercase whitespace-nowrap"
          >
            APPLY FOR CAPITAL
          </Button>

          {/* Sub-CTA Text */}
          <p className="text-body-xs italic text-white text-center">
            One application. Access to all loan programs.
          </p>
        </div>
      </div>
    </section>
  );
}
