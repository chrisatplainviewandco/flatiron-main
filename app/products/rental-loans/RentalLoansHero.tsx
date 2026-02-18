"use client";

import { useVideoAutoplay } from "@/app/hooks/useVideoAutoplay";
import Button from "@/app/components/shared/Button";
export default function RentalLoansHero() {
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
        <source src="/videos/rental-loans-hero.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div
        className="absolute top-0 left-0 w-full h-full"
        style={{
          background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, #000000 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center py-20">
        <div className="max-w-container-max mx-auto px-4 md:px-8 lg:px-20 w-full text-center">
          {/* Eyebrow */}
          <p className="text-lg font-medium text-white leading-normal tracking-[-0.02em] mb-6">
            Rental Loans
          </p>

          {/* Headline */}
          <h1 className="text-display-2xl text-white mb-6">
            Stop submitting tax returns.
          </h1>

          {/* Subtext */}
          <p className="text-body-xl text-white max-w-3xl mx-auto mb-12 leading-relaxed">
            Qualify based on the property&apos;s cash flow, not your personal
            income. 30-Year Fixed Rates. Closes in as little as 10 days.
          </p>

          {/* CTA Button */}
          <Button variant="ghost" size="md" href="#price-rental-loan">
            PRICE MY RENTAL LOAN
          </Button>

          {/* Sub-CTA Text */}
          <p className="text-body-xs text-white/80 italic mt-4">
            No W-2s or Personal DTI required.
          </p>
        </div>
      </div>
    </section>
  );
}
