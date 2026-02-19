import Image from "next/image";
import { Check } from "lucide-react";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function InvestorsWhyUs() {
  const benefits = [
    {
      title: "Reliable Draws:",
      description:
        "Nothing kills a flip faster than waiting for construction funds. We process draws in 48 hours so your crews keep working.",
    },
    {
      title: "Asset-Based Underwriting:",
      description:
        "We don\u2019t care about your W-2. We care about the property\u2019s value and your track record.",
    },
    {
      title: "Relationship Pricing:",
      description:
        "The more you do with us, the better your terms get. We reward loyalty and volume.",
    },
  ];

  return (
    <Section paddingY="lg">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div>
            <AccentPill eyebrow="WHY PROFESSIONALS CHOOSE FLATIRON" />

            <h2 className="text-display-md text-neutral-black mb-4">
              We don&apos;t just fund deals.
              <br />
              <span className="text-primary-blue">We fuel businesses.</span>
            </h2>

            <p className="text-base text-neutral-gray-700 leading-relaxed mb-8">
              Amateur lenders slow you down with paperwork and committees. Flatiron
              Realty Capital is built for speed and scale.
            </p>

            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary-blue mt-0.5 shrink-0" />
                  <p className="text-base text-neutral-gray-700 leading-normal tracking-[-0.02em]">
                    {benefit.title} {benefit.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column - Image */}
          <div className="lg:pt-[86px]">
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-md">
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
