"use client";

import { useVideoAutoplay } from "../hooks/useVideoAutoplay";
import Button from "./shared/Button";

export default function Hero() {
  const videoRef = useVideoAutoplay();
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background - Video on desktop, fallback for mobile */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 block lg:hidden" />

      {/* Video Background - Desktop only */}
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover hidden lg:block"
      >
        <source src="/Flatiron_1.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-linear-to-r from-black/40 via-black/10 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center py-20">
        <div className="max-w-360 mx-auto px-4 md:px-8 lg:px-20 w-full">
          <div className="max-w-4xl">
            <h1 className="text-display-xl text-white mb-6">
              Move Fast.
              <br />
              Build Faster.
            </h1>
            <p className="text-xl text-white max-w-3xl mb-8 leading-normal tracking-[-0.02em]">
              We are real estate at speed: the fastest private lender in luxury
              home building in the world; built for the builders, developers,
              and investors who push the market forward.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 lg:gap-4">
              <Button variant="ghost" size="md" href="#get-quote">
                GET A QUOTE
              </Button>
              <Button variant="frosted" size="md" href="#login-ironlinc" className="tracking-wider">
                LOGIN TO IRONLINC
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
