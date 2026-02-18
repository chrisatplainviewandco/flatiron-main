import Image from "next/image";
import { Check } from "lucide-react";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function InvestorsWhyUs() {
  const benefits = [
    "Reliable Draws: Nothing kills a flip faster than waiting for construction funds. We process draws in 48 hours so your crews keep working.",
    "Asset-Based Underwriting: We don\u2019t care about your W-2. We care about the property\u2019s value and your track record.",
    "Relationship Pricing: The more you do with us, the better your terms get. We reward loyalty and volume.",
  ];

  return (
    <Section paddingY="none" className="lg:pt-8 lg:pb-24">
      <Container>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-stretch">
          {/* Left Column - Text */}
          <div className="flex-1 flex flex-col gap-4">
            <h2 className="text-display-lg text-neutral-black">
              We don&apos;t just fund deals.
              <br />
              <span className="text-primary-blue">We fuel businesses.</span>
            </h2>

            <p className="text-body-md text-neutral-gray-700">
              Amateur lenders slow you down with paperwork and committees.
              Flatiron Realty Capital is built for speed and scale.
            </p>

            <ul className="flex flex-col gap-4 mt-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check
                    className="w-6 h-6 text-primary-blue shrink-0"
                    strokeWidth={2}
                  />
                  <p className="text-body-base text-neutral-gray-700">
                    {benefit}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column - Image */}
          <div className="flex-1">
            <div className="relative w-full h-full rounded-2xl overflow-hidden">
              <Image
                src="/images/investors-why-us-luxury-home.png"
                alt="Modern luxury home with pool at sunset"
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
