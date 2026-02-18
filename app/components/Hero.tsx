"use client";

import { useVideoAutoplay } from "../hooks/useVideoAutoplay";
import Button from "./shared/Button";

export default function Hero() {
  const videoRef = useVideoAutoplay();
  return (
    <div className="relative h-screen w-full overflow-hidden group">
      {/* Video Background — full viewport height */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/Flatiron_1.mp4" type="video/mp4" />
      </video>

      {/* Hero Content — viewport minus navbar */}
      <section className="relative z-10 h-[calc(100vh-var(--nav-height))] mt-[var(--nav-height)] flex flex-col justify-end lg:justify-center px-4 py-8 lg:py-0 lg:px-8 xl:px-16">
        <div className="max-w-container-nav mx-auto w-full">
          <div className="flex flex-col gap-6 lg:gap-12">
            {/* Heading group */}
            <div className="flex flex-col gap-4 lg:gap-6">
              <h1 className="text-display-3xl leading-tight lg:leading-none text-white max-w-[928px]">
                Move Fast.
                <br />
                Build Faster.
              </h1>
              <p className="text-body-base lg:text-hero-subtitle text-white max-w-[768px]">
                We are real estate at speed: the fastest private lender in luxury
                home building in the world; built for the builders, developers,
                and investors who push the market forward.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-row items-center gap-4">
              <Button variant="ghost" size="md" href="#get-quote" className="h-10 w-[135px] text-sm lg:h-12 lg:w-auto lg:px-6 lg:text-base uppercase whitespace-nowrap">
                GET A QUOTE
              </Button>
              <Button
                variant="frosted"
                size="md"
                href="#login-ironlinc"
                className="h-10 w-[177px] text-sm lg:h-12 lg:w-auto lg:px-6 lg:text-base uppercase whitespace-nowrap"
              >
                LOGIN TO IRONLINC
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
