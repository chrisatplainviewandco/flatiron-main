"use client";

import AccentPill from "./AccentPill";
import Section from "./shared/Section";
import Container from "./shared/Container";
import { useVideoAutoplay } from "../hooks/useVideoAutoplay";

interface ValueProp {
  title: string;
  description: string;
  video: string;
}

const valueProps: ValueProp[] = [
  {
    title: "Same-Day Term Sheets",
    description: "Submit a deal at 9 AM, get terms by 5 PM.",
    video: "/videos/value-prop-2.mp4",
  },
  {
    title: "Direct Access",
    description: "Speak directly to decision-makers, not a call center.",
    video: "/videos/value-prop-1.mp4",
  },
  {
    title: "Nationwide Reach",
    description: "Lending in NY, FL, CA, TX, CO, AZ, and beyond.",
    video: "/videos/value-prop-3.mp4",
  },
];

function ValuePropCard({ prop }: { prop: ValueProp }) {
  const videoRef = useVideoAutoplay();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h3 className="text-display-sm text-neutral-black">{prop.title}</h3>
        <p className="text-body-base text-neutral-gray-700">
          {prop.description}
        </p>
      </div>
      <div className="relative w-full h-64 overflow-hidden rounded-2xl">
        <video
          ref={videoRef}
          src={prop.video}
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

export default function BrandStorySection() {
  return (
    <Section paddingY="lg" background="gray">
      <Container>
        {/* Section Header - 2 Column */}
        <div className="mb-8">
          <AccentPill eyebrow="OUR SOLUTIONS" />
          <div className="grid grid-cols-1 lg:grid-cols-2 items-end">
            <div>
              <h2 className="text-display-md">
                Flatiron is the{" "}
                <span className="text-primary-blue">future of lending.</span>
              </h2>
            </div>
            <p className="text-body-md text-neutral-gray-700 leading-relaxed">
              Real estate moves fast. Your lender should too. Our proprietary
              IronLinc platform streamlines underwriting, giving you
              transparency from application to draw management.
            </p>
          </div>
        </div>

        {/* Value Props Grid - 3 Column */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {valueProps.map((prop) => (
            <ValuePropCard key={prop.title} prop={prop} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
