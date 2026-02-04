"use client";

import AccentPill from "./AccentPill";
import { useVideoAutoplay } from '../hooks/useVideoAutoplay';

interface ValueProp {
  title: string;
  description: string;
  video: string;
}

const valueProps: ValueProp[] = [
  {
    title: "Same-Day Term Sheets",
    description: "Submit a deal at 9 AM, get terms by 5 PM.",
    video: "/videos/value-prop-1.mp4",
  },
  {
    title: "Direct Access",
    description: "Speak directly to decision-makers, not a call center.",
    video: "/videos/value-prop-2.mp4",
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
    <div>
      <h3 className="text-2xl font-semibold text-black mb-2">
        {prop.title}
      </h3>
      <p className="text-base text-[#707070] leading-relaxed mb-6">
        {prop.description}
      </p>
      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl">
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
    <section className="w-full py-20 px-20 bg-[#fbfbfb]">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header - 2 Column */}
        <div className="mb-16">
          <div className="mb-6">
            <AccentPill />
          </div>
          <div className="grid grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-xs font-semibold uppercase text-black tracking-wide mb-8">
                OUR SOLUTIONS
              </p>
              <h2 className="text-[48px] font-medium leading-[1.2] tracking-[-0.02em]">
                Flatiron is the{" "}
                <span className="text-[#0066FF]">future of lending.</span>
              </h2>
            </div>
            <p className="text-base text-[#707070] leading-relaxed pt-14">
              Real estate moves fast. Your lender should too. Our proprietary
              IronLinc platform streamlines underwriting, giving you
              transparency from application to draw management.
            </p>
          </div>
        </div>

        {/* Value Props Grid - 3 Column */}
        <div className="grid grid-cols-3 gap-6">
          {valueProps.map((prop) => (
            <ValuePropCard key={prop.title} prop={prop} />
          ))}
        </div>
      </div>
    </section>
  );
}
