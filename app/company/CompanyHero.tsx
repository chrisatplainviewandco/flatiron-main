"use client";

import { useVideoAutoplay } from "@/app/hooks/useVideoAutoplay";
import GradientOverlay from "@/app/components/shared/GradientOverlay";

export default function CompanyHero() {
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
        <source src="/videos/company-hero.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <GradientOverlay />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center py-20">
        <div className="max-w-container-max mx-auto px-4 md:px-8 lg:px-20 w-full text-center">
          {/* Eyebrow */}
          <p className="text-eyebrow text-neutral-white mb-6">
            OUR STORY
          </p>

          {/* Headline */}
          <h1 className="text-display-xl font-light text-neutral-white mb-6">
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
