"use client";

import { useVideoAutoplay } from "@/app/hooks/useVideoAutoplay";
import Button from "@/app/components/shared/Button";
import GradientOverlay from "@/app/components/shared/GradientOverlay";

export default function InvestorsHero() {
  const videoRef = useVideoAutoplay();
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "800px" }}>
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

      {/* Content: vertically centered between bottom of nav and bottom of hero */}
      <div className="relative z-10 h-full flex flex-col pt-20">
        <div className="flex-1 flex flex-col justify-center items-center max-w-container-max mx-auto px-4 md:px-8 lg:px-20 w-full text-center">
          {/* Eyebrow */}
          <p className="text-xs font-semibold text-white uppercase tracking-wider mb-6">
            FOR DIRECT CLIENTS
          </p>

          {/* Headline */}
          <h1 className="text-display-lg text-white mb-6">
            Scale your portfolio. Fast.
          </h1>

          {/* Subtext */}
          <p className="text-hero-subtitle text-white max-w-3xl mx-auto mb-12 leading-relaxed">
            The direct lender for professional real estate investors. We combine the speed of
            hard money with the reliability of institutional capital.
          </p>

          {/* CTA Button */}
          <Button variant="secondary" size="md" href="#get-quote">
            APPLY FOR CAPITAL
          </Button>

          {/* Sub-CTA Text */}
          <p className="text-sm italic text-white/80 mt-6">
            One application. Access to all loan programs.
          </p>
        </div>
      </div>
    </section>
  );
}
