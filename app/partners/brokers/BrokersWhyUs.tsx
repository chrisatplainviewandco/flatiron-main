import Image from "next/image";
import { Check } from "lucide-react";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function BrokersWhyUs() {
  const benefits = [
    {
      title: "We Make You Look Good:",
      description:
        "With 5-day closings and 24-hour term sheets, your clients will wonder how you pulled it off.",
    },
    {
      title: "We Do The Heavy Lifting:",
      description:
        "You introduce the deal; our dedicated account managers handle the underwriting, title, and appraisal coordination.",
    },
    {
      title: "We Fund Tough Deals:",
      description:
        'When the bank says "No" to your client\'s credit score or timeline, we say "Yes" to the asset.',
    },
  ];

  return (
    <Section paddingY="lg">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div>
            <AccentPill eyebrow="Why Us" />

            <h2 className="text-heading-xl font-medium text-neutral-black mb-6">
              You find the deal.{" "}
              <span className="text-primary-blue">
                We get it across the finish line.
              </span>
            </h2>

            <p className="text-base text-neutral-gray-700 leading-relaxed mb-8">
              Your reputation depends on your lender&apos;s performance. Stop
              losing sleep over whether your deal will fund. Flatiron Realty
              Capital is a direct lender with in-house decision-making.
            </p>

            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary-blue mt-0.5 shrink-0" />
                  <p className="text-base text-neutral-gray-700 leading-normal tracking-[-0.02em]">
                    <span className="font-semibold">{benefit.title}</span>{" "}
                    {benefit.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column - Image */}
          <div className="lg:pt-[86px]">
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-md">
              <Image
                src="/images/brokers-why-us.png"
                alt="Two professionals collaborating over laptop in office"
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
