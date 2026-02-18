import Image from "next/image";
import { ChevronRight } from "lucide-react";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

const caseStudies = [
  {
    image: "/images/case-study-brooklyn-rowhome.jpg",
    title: 'Atlanta, GA (The "Seasoning" Cash-Out)',
    scenario:
      "Investor bought a foreclosure for cash. Needed liquidity immediately.",
    result: "75% LTV Cash-Out funded in 10 days. No seasoning period required.",
  },
  {
    image: "/images/case-study-brooklyn-modern.jpg",
    title: 'Philadelphia, PA (The "Wholetail")',
    scenario:
      "Property needed $15k in cosmetics. Too small for a construction loan.",
    result: "Funded 85% of Purchase + 100% of Light Rehab. Sold in 4 months.",
  },
];

export default function StabilizedBridgeCaseStudies() {
  return (
    <Section paddingY="none" className="py-12 lg:py-24">
      <Container>
        {/* Header */}
        <AccentPill eyebrow="Case Studies" />

        <h2 className="text-display-md text-neutral-gray-900 mb-8">
          Deals we&apos;ve bridged.
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="rounded-2xl overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Image */}
              <div className="relative w-full aspect-[16/9]">
                <Image
                  src={study.image}
                  alt={study.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4 lg:p-8 bg-card-bg border-r border-b border-l border-overlay-light rounded-b-2xl">
                <h3 className="text-display-sm font-medium text-neutral-black mb-6">
                  {study.title}
                </h3>

                {/* Scenario/Result Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8 mb-6">
                  <div>
                    <p className="text-sm font-medium text-neutral-gray-700 tracking-normal leading-[150%] mb-2">
                      Scenario
                    </p>
                    <p className="text-base font-normal text-neutral-gray-700 leading-[150%] tracking-[-0.02em]">
                      {study.scenario}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-neutral-gray-700 tracking-normal leading-[150%] mb-2">
                      Result
                    </p>
                    <p className="text-base font-normal text-neutral-gray-700 leading-[150%] tracking-[-0.02em]">
                      {study.result}
                    </p>
                  </div>
                </div>

                {/* Learn More Link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-primary-blue text-base font-semibold hover:underline"
                >
                  Learn more
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
