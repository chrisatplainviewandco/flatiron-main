"use client";

import { useVideoAutoplay } from "@/app/hooks/useVideoAutoplay";

export default function PrivacyPolicyHero() {
  const videoRef = useVideoAutoplay();

  return (
    <section className="relative w-full overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/videos/privacy-policy-hero.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, #000000 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center py-28 md:py-36 lg:py-44">
        <h1 className="text-display-2xl text-white">Privacy Policy</h1>
      </div>
    </section>
  );
}
