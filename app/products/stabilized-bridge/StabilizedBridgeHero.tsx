"use client";

import { useVideoAutoplay } from "@/app/hooks/useVideoAutoplay";
import Button from "@/app/components/shared/Button";

export default function StabilizedBridgeHero() {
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
        <source src="/videos/stabilized-bridge-hero.mp4" type="video/mp4" />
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
            STABILIZED BRIDGE
          </p>

          {/* Headline */}
          <h1 className="text-display-2xl text-white mb-6">
            Secure the asset. Stabilize. Exit.
          </h1>

          {/* Subtext */}
          <p className="text-body-xl text-white max-w-3xl mx-auto mb-12 leading-relaxed">
            Flexible 12-24 month financing for &quot;in-between&quot; deals.
            Close in 5 days. No heavy rehab required. No long-term lock-in.
          </p>

          {/* CTA Button */}
          <Button variant="ghost" size="md" href="#get-gap-funding">
            GET GAP FUNDING
          </Button>

          {/* Sub-CTA Text */}
          <p className="text-sm text-white/80 italic mt-4">
            Interest-Only Payments to maximize cash flow
          </p>
        </div>
      </div>
    </section>
  );
}
