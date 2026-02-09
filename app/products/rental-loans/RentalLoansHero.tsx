"use client";

import { useVideoAutoplay } from "@/app/hooks/useVideoAutoplay";
import Button from "@/app/components/shared/Button";
import GradientOverlay from "@/app/components/shared/GradientOverlay";

export default function RentalLoansHero() {
  const videoRef = useVideoAutoplay();
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background - Gradient on mobile, video on desktop */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 block lg:hidden" />

      {/* Video Background - Desktop only */}
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover hidden lg:block"
      >
        <source src="/videos/rental-loans-hero.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <GradientOverlay />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center py-20">
        <div className="max-w-container-max mx-auto px-4 md:px-8 lg:px-20 w-full text-center">
          {/* Eyebrow */}
          <p className="text-xs font-semibold text-white uppercase tracking-wider mb-6">
            RENTAL LOANS
          </p>

          {/* Headline */}
          <h1 className="text-display-xl font-light text-white mb-6">
            Stop submitting tax returns.
          </h1>

          {/* Subtext */}
          <p className="text-xl text-white max-w-3xl mx-auto mb-10 leading-relaxed">
            Qualify based on the property&apos;s cash flow, not your personal income. 30-Year Fixed Rates. Closes in as little as 10 days.
          </p>

          {/* CTA Button */}
          <Button variant="ghost" size="md" href="#price-rental-loan">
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
