"use client";

import { useState } from "react";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

type TabKey = "flippers" | "landlord" | "portfolio";

export default function InvestorsProductOffering() {
  const [activeTab, setActiveTab] = useState<TabKey>("flippers");

  const tabs: { key: TabKey; label: string }[] = [
    { key: "flippers", label: "FOR FLIPPERS" },
    { key: "landlord", label: "FOR THE LANDLORD" },
    { key: "portfolio", label: "FOR THE PORTFOLIO BUILDER" },
  ];

  return (
    <Section paddingY="lg">
      <Container>
        <AccentPill eyebrow="THE TOOLKIT" />

        <h2 className="text-display-md text-neutral-black mb-8">
          Your &quot;pocket&quot;{" "}
          <span className="text-primary-blue">financing options.</span>
        </h2>

        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`h-12 px-6 rounded-full text-base font-semibold uppercase transition-colors ${
                activeTab === tab.key
                  ? "bg-primary-dark-blue text-white"
                  : "bg-white border border-neutral-gray-700 text-neutral-black hover:bg-neutral-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </Container>
    </Section>
  );
}
