"use client";

import { useVideoAutoplay } from "@/app/hooks/useVideoAutoplay";
import Button from "@/app/components/shared/Button";

export default function FixFlipsHero() {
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
        <source src="/videos/fix-flips-hero.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/30" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center py-24">
        <div className="max-w-360 mx-auto px-20 w-full text-center">
          {/* Eyebrow */}
          <p className="text-xs font-semibold text-white uppercase tracking-wider mb-6">
            RENTAL LOANS
          </p>

          {/* Headline */}
          <h1 className="text-[72px] font-light text-white leading-tight tracking-tight mb-6">
            Don't let slow capital kill your deal.
          </h1>

          {/* Subtext */}
          <p className="text-xl text-white max-w-3xl mx-auto mb-10 leading-relaxed">
            Direct lending with in-house decisions. We provide term sheets in hours and funding in as little as 5 days.
          </p>

          {/* CTA Button */}
          <Button variant="ghost" size="md" href="#get-term-sheet">
            GET A TERM SHEET TODAY
          </Button>
        </div>
      </div>
    </section>
  );
}
