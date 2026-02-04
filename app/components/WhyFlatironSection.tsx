"use client";

import AccentPill from "./AccentPill";

interface ValueProp {
  title: string;
  description: string;
}

const valueProps: ValueProp[] = [
  {
    title: "Fast, dependable closings",
    description:
      "Same-day commitments and closings in as little as five business days keep your projects moving without delay.",
  },
  {
    title: "Competitive, direct-lender rates",
    description:
      "No middlemen. No added layers. Just fair, consistent pricing designed to maximize your returns.",
  },
  {
    title: "Flexible loan solutions",
    description:
      "From fix and flip to ground-up construction, land deals, and bridge financing, our programs adapt to your strategy and experience level.",
  },
  {
    title: "Proven track record",
    description:
      "Billions funded with thousands of satisfied borrowers nationwide.",
  },
];

function ValuePropCard({ prop }: { prop: ValueProp }) {
  return (
    <div className="border-l-4 border-[#0066FF] pl-6">
      <h3 className="text-xl font-semibold text-black mb-2">{prop.title}</h3>
      <p className="text-base text-[#707070] leading-[1.5] tracking-[-0.02em]">
        {prop.description}
      </p>
    </div>
  );
}

export default function WhyFlatironSection() {
  return (
    <section className="w-full py-20 px-20 bg-white">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <div className="mb-4">
            <AccentPill />
          </div>

          <p className="text-xs font-semibold uppercase text-black tracking-wide mb-6">
            WHY FLATIRON
          </p>

          <h2 className="text-[48px] font-medium leading-[1.2] tracking-[-0.02em]">
            This is why investors{" "}
            <span className="text-[#0066FF] underline">choose Flatiron.</span>
          </h2>
        </div>

        {/* 2x2 Value Props Grid */}
        <div className="grid grid-cols-2 gap-x-16 gap-y-12">
          {valueProps.map((prop, index) => (
            <ValuePropCard key={index} prop={prop} />
          ))}
        </div>
      </div>
    </section>
  );
}
