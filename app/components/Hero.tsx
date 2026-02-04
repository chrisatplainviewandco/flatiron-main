"use client";

import { useVideoAutoplay } from "../hooks/useVideoAutoplay";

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

      {/* Fallback Image (hidden, only shows if video fails) */}
      <img
        src="/Flatiron_1.mp4"
        alt="Flatiron background"
        className="absolute top-0 left-0 w-full h-full object-cover hidden"
      />

      {/* Gradient Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-linear-to-r from-black/40 via-black/10 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center py-24">
        <div className="max-w-360 mx-auto px-20 w-full">
          <div className="max-w-4xl">
            <h1 className="text-[72px] font-medium text-white leading-none tracking-[-0.02em] mb-6">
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
            <div className="flex items-center gap-4">
              <a
                href="#get-quote"
                className="px-6 py-3 bg-white text-black text-sm font-medium rounded-full hover:bg-gray-100 transition-colors"
              >
                GET A QUOTE
              </a>
              <a
                href="#login-ironlinc"
                className="px-6 py-3 border-2 border-white/60 text-white text-sm font-semibold rounded-full bg-white/5 backdrop-blur-lg backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] hover:bg-white/10 hover:text-white transition-colors tracking-wider"
              >
                LOGIN TO IRONLINC
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
