"use client";

import { useVideoAutoplay } from "@/app/hooks/useVideoAutoplay";
import GradientOverlay from "@/app/components/shared/GradientOverlay";

export default function CompanyHero() {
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
        <source src="/videos/company-hero.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <GradientOverlay />

      {/* Content: vertically centered between bottom of nav and bottom of hero */}
      <div className="relative z-10 h-full flex flex-col pt-20">
        <div className="flex-1 flex flex-col justify-center items-center max-w-container-max mx-auto px-4 md:px-8 lg:px-20 w-full text-center">
          {/* Eyebrow */}
          <p className="text-eyebrow text-neutral-white mb-6">
            OUR STORY
          </p>

          {/* Headline */}
          <h1 className="text-display-lg text-neutral-white mb-6">
            Expertise. Execution. Excellence.
          </h1>

          {/* Subtext */}
          <p className="text-body-lg text-neutral-white max-w-2xl mx-auto leading-relaxed">
            We combine deep market expertise with disciplined processes to
            deliver consistent, reliable outcomes for our partners.
          </p>
        </div>
      </div>
    </section>
  );
}
