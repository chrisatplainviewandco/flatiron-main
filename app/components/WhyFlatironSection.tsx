"use client";

import Section from "./shared/Section";
import Container from "./shared/Container";
import SectionHeader from "./shared/SectionHeader";
import Grid from "./shared/Grid";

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
    <div className="border-l-4 border-primary-blue pl-6">
      <h3 className="text-heading-sm font-semibold text-neutral-black mb-2">{prop.title}</h3>
      <p className="text-body-md text-neutral-gray-600 leading-[1.5] tracking-[-0.02em]">
        {prop.description}
      </p>
    </div>
  );
}

export default function WhyFlatironSection() {
  return (
    <Section paddingY="lg">
      <Container>
        {/* Section Header */}
        <div className="mb-6 lg:mb-12">
          <SectionHeader
            eyebrow="WHY FLATIRON"
            heading="This is why investors choose Flatiron."
            highlightWords={['choose Flatiron']}
          />
        </div>

        {/* 2x2 Value Props Grid */}
        <Grid columns={2} gap="lg" className="gap-x-16 gap-y-10">
          {valueProps.map((prop, index) => (
            <ValuePropCard key={index} prop={prop} />
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
