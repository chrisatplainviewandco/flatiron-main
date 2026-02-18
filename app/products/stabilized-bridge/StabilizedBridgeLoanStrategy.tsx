"use client";

import Image from "next/image";
import { useState } from "react";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function StabilizedBridgeLoanStrategy() {
  const [activeTab, setActiveTab] = useState<"flipping" | "holding">(
    "flipping",
  );

  const content = {
    flipping: [
      {
        title: "Maximize Your Spread",
        description:
          "Don't pay for a heavy construction loan if you are just doing paint and carpet. Our Bridge rates are lower than Fix & Flip loans, keeping more profit in your pocket when you sell.",
      },
      {
        title: "Buy Time, Not Fees.",
        description:
          "Interest rates high right now? Don't lock in a 30-year rate you hate. Use a Bridge loan to secure the property today, and refinance when the market improves or the property appraises higher.",
      },
    ],
    holding: [
      {
        title: "Maximize Your Spread",
        description:
          "Don't pay for a heavy construction loan if you are just doing paint and carpet. Our Bridge rates are lower than Fix & Flip loans, keeping more profit in your pocket when you sell.",
      },
      {
        title: "Buy Time, Not Fees.",
        description:
          "Interest rates high right now? Don't lock in a 30-year rate you hate. Use a Bridge loan to secure the property today, and refinance when the market improves or the property appraises higher.",
      },
    ],
  };

  return (
    <Section paddingY="none" className="py-12 lg:py-24">
      <Container>
        {/* Header */}
        <AccentPill eyebrow="The Process" />

        <h2 className="text-display-md text-neutral-black mb-8">
          The <span className="font-medium text-primary-blue">right loan</span>{" "}
          for the{" "}
          <span className="font-medium text-primary-blue">right strategy</span>.
        </h2>

        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-3 mb-8 lg:mb-16">
          <button
            onClick={() => setActiveTab("flipping")}
            className={`px-6 py-3 rounded-full text-base font-semibold uppercase tracking-wide transition-colors ${
              activeTab === "flipping"
                ? "bg-primary-blue text-white"
                : "bg-white border border-neutral-gray-900 text-neutral-black hover:bg-neutral-gray-100"
            }`}
          >
            I&apos;M FLIPPING (LIGHT REHAB)
          </button>
          <button
            onClick={() => setActiveTab("holding")}
            className={`px-6 py-3 rounded-full text-base font-semibold uppercase tracking-wide transition-colors ${
              activeTab === "holding"
                ? "bg-primary-blue text-white"
                : "bg-white border border-neutral-gray-900 text-neutral-black hover:bg-neutral-gray-100"
            }`}
          >
            I&apos;M HOLDING (WAITING TO REFI)
          </button>
        </div>

        {/* Two-Column Content - Row by Row */}
        <div className="flex flex-col gap-4">
          {content[activeTab].map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16"
            >
              {/* Left - Benefit Block */}
              <div className="flex flex-col justify-start">
                <h3 className="text-heading-lg text-neutral-black mb-3">
                  {item.title}
                </h3>
                <p className="text-body-md text-neutral-gray-700 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Right - Image */}
              <div className="relative w-full aspect-[608/263] rounded-xl overflow-hidden">
                <Image
                  src="/images/loan-construction.jpg"
                  alt="House under construction"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
