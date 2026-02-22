"use client";

import { useVideoAutoplay } from "@/app/hooks/useVideoAutoplay";
import Button from "@/app/components/shared/Button";
import GradientOverlay from "@/app/components/shared/GradientOverlay";

export default function RentalLoansHero() {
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
        <source src="/videos/rental-loans-hero.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <GradientOverlay />

      {/* Content: vertically centered between bottom of nav and bottom of hero */}
      <div className="relative z-10 h-full flex flex-col pt-20">
        <div className="flex-1 flex flex-col justify-center items-center max-w-container-max mx-auto px-4 md:px-8 lg:px-20 w-full text-center">
          {/* Eyebrow */}
          <p className="text-xs font-semibold text-white uppercase tracking-wider mb-6">
            RENTAL LOANS
          </p>

          {/* Headline */}
          <h1 className="text-display-lg text-white mb-6">
            Stop submitting tax returns.
          </h1>

          {/* Subtext */}
          <p className="text-hero-subtitle text-white max-w-3xl mx-auto mb-12 leading-relaxed">
            Qualify based on the property&apos;s cash flow, not your personal income. 30-Year Fixed Rates. Closes in as little as 10 days.
          </p>

          {/* CTA Button */}
          <Button variant="ghost" size="md" href="#get-quote">
            PRICE MY RENTAL LOAN
          </Button>

          {/* Sub-CTA Text */}
          <p className="text-sm text-white/80 italic mt-4">
            No W-2s or Personal DTI required.
          </p>
        </div>
      </div>
    </section>
  );
}
