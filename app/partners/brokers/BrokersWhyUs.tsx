import Image from "next/image";
import { Check } from "lucide-react";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function BrokersWhyUs() {
  const benefits = [
    {
      label: "We Make You Look Good",
      text: "With 5-day closings and 24-hour term sheets, your clients will wonder how you pulled it off.",
    },
    {
      label: "We Do The Heavy Lifting",
      text: "You introduce the deal; our dedicated account managers handle the underwriting, title, and appraisal coordination.",
    },
    {
      label: "We Fund Tough Deals",
      text: 'When the bank says "No" to your client\'s credit score or timeline, we say "Yes" to the asset.',
    },
  ];

  return (
    <Section paddingY="none" className="lg:pb-24 lg:pt-8">
      <Container>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-stretch">
          {/* Left Column - Text */}
          <div className="flex-1 flex flex-col gap-4">
            <h2 className="text-display-lg text-neutral-black">
              You find the deal.{" "}
              <span className="text-primary-blue">
                We get it across the finish line.
              </span>
            </h2>

            <p className="text-body-md text-neutral-gray-700">
              Your reputation depends on your lender&apos;s performance. Stop
              losing sleep over whether your deal will fund. Flatiron Realty
              Capital is a direct lender with in-house decision-making.
            </p>

            <ul className="flex flex-col gap-4 mt-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check className="w-6 h-6 text-primary-blue shrink-0" strokeWidth={2} />
                  <p className="text-body-base text-neutral-gray-700">
                    {benefit.label}: {benefit.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column - Image */}
          <div className="flex-1">
            <div className="relative w-full h-full rounded-2xl overflow-hidden">
              <Image
                src="/images/fix-flips-construction.jpg"
                alt="Construction framing aerial view"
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
