"use client";

import { useVideoAutoplay } from "../hooks/useVideoAutoplay";
import Button from "./shared/Button";

export default function Hero() {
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
        <source src="/Flatiron_1.mp4" type="video/mp4" />
      </video>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center py-20">
        <div className="max-w-container-max mx-auto px-4 md:px-8 lg:px-20 w-full">
          <div className="max-w-4xl">
            <h1 className="text-display-xl text-white mb-6">
              Move Fast.
              <br />
              Build Faster.
            </h1>
            <p className="text-hero-subtitle text-white max-w-3xl mb-12">
              We are real estate at speed: the fastest private lender in luxury
              home building in the world; built for the builders, developers,
              and investors who push the market forward.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
              <Button variant="ghost" size="md" href="#get-quote" className="px-6 py-3 min-h-[48px]">
                GET A QUOTE
              </Button>
              <Button
                variant="frosted"
                size="md"
                href="#login-ironlinc"
                className="tracking-wider"
              >
                LOGIN TO IRONLINC
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
