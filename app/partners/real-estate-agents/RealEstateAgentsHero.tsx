"use client";

import { useVideoAutoplay } from "@/app/hooks/useVideoAutoplay";
import Button from "@/app/components/shared/Button";
import GradientOverlay from "@/app/components/shared/GradientOverlay";

export default function RealEstateAgentsHero() {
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
        <source src="/videos/real-estate-agents-hero.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <GradientOverlay />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center px-4 md:px-8 lg:px-16">
        <div className="max-w-container-nav w-full flex flex-col items-center gap-8">
          {/* Heading group */}
          <div className="flex flex-col items-center gap-4">
            <p className="text-body-lg font-medium text-white">FOR AGENTS</p>
            <h1 className="text-display-2xl text-white max-w-[1080px] text-center">
              Make your buyer&apos;s offer
              <br />
              indestructible.
            </h1>
            <p className="text-body-xl text-white max-w-[768px] text-center">
              Turn financing contingencies into cash-like closings. We fund the
              investors that traditional banks reject—in as little as 5 days.
            </p>
          </div>

          {/* CTA Button */}
          <Button variant="ghost" size="md" className="h-12 px-6 uppercase whitespace-nowrap">
            GET VERIFIED PROOF OF FUNDS
          </Button>

          {/* Sub-CTA Text */}
          <p className="text-body-xs italic text-white text-center">
            Instant generation. No cost. No credit pull.
          </p>
        </div>
      </div>
    </section>
  );
}
