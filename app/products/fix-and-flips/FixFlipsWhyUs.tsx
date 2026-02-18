import Image from "next/image";
import { Check } from "lucide-react";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function FixFlipsWhyUs() {
  const benefits = [
    {
      title: "No Middlemen:",
      description: "You speak directly to the decision-makers.",
    },
    {
      title: "Common Sense Underwriting:",
      description: "We look at the asset's value, not just your tax returns.",
    },
    {
      title: "Reliability:",
      description:
        "When we issue a term sheet, we close. No last-minute re-trading.",
    },
  ];

  return (
    <Section paddingY="none" className="pt-8 pb-12 lg:pt-8 lg:pb-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div>
            <AccentPill eyebrow="Why Us" />

            {/* Headline */}
            <h2 className="text-heading-xl font-medium text-neutral-black mb-6">
              We move at the{" "}
              <span className="text-primary-blue">speed of the market.</span>
            </h2>

            {/* Body */}
            <p className="text-body-md text-neutral-gray-700 leading-relaxed mb-8">
              When you find the perfect property, you don&apos;t have 30 days to
              wait for a bank committee. Flatiron Realty Capital is a direct
              lender. That means we hold the checkbook, we make the decisions,
              and we wire the funds.
            </p>

            {/* Checklist */}
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-primary-blue mt-0.5 shrink-0" />
                  <p className="text-base font-normal leading-normal tracking-[-0.02em] text-neutral-gray-700">
                    {benefit.title} {benefit.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column - Image */}
          <div>
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-md">
              <Image
                src="/images/fix-flips-construction.jpg"
                alt="House under construction"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
