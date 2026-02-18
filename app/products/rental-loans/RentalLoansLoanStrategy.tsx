"use client";

import Image from "next/image";
import { useState } from "react";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function RentalLoansLoanStrategy() {
  const [activeTab, setActiveTab] = useState<"buying" | "refinancing">(
    "buying",
  );

  const content = {
    buying: [
      {
        title: "Beat the Cash Buyers",
        description:
          "In a competitive market, speed wins. With Flatiron's Proof of Funds, your offer is as good as cash. We give you the leverage to take down multiple projects at once.",
      },
      {
        title: "Unlock Your Equity",
        description:
          "Trapped equity is dead money. We help you pull cash out of your existing properties to fund new deals, scale your portfolio, and maximize your returns.",
      },
    ],
    refinancing: [
      {
        title: "Beat the Cash Buyers",
        description:
          "In a competitive market, speed wins. With Flatiron's Proof of Funds, your offer is as good as cash. We give you the leverage to take down multiple projects at once.",
      },
      {
        title: "Unlock Your Equity",
        description:
          "Trapped equity is dead money. We help you pull cash out of your existing properties to fund new deals, scale your portfolio, and maximize your returns.",
      },
    ],
  };

  return (
    <Section paddingY="none" className="py-12 lg:py-24">
      <Container>
        {/* Header */}
        <AccentPill eyebrow="The Process" />

        <h2 className="text-display-lg text-neutral-black mb-8">
          The <span className="font-medium text-primary-blue">right loan</span>{" "}
          for the{" "}
          <span className="font-medium text-primary-blue">right strategy</span>.
        </h2>

        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-3 mb-8 lg:mb-16">
          <button
            onClick={() => setActiveTab("buying")}
            className={`px-6 py-3 rounded-full text-base font-semibold uppercase tracking-wide transition-colors ${
              activeTab === "buying"
                ? "bg-primary-blue text-white"
                : "bg-white border border-neutral-gray-900 text-neutral-black hover:bg-neutral-gray-100"
            }`}
          >
            I&apos;M BUYING A NEW RENTAL
          </button>
          <button
            onClick={() => setActiveTab("refinancing")}
            className={`px-6 py-3 rounded-full text-base font-semibold uppercase tracking-wide transition-colors ${
              activeTab === "refinancing"
                ? "bg-primary-blue text-white"
                : "bg-white border border-neutral-gray-900 text-neutral-black hover:bg-neutral-gray-100"
            }`}
          >
            I&apos;M REFINANCING FOR CASH OUT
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
