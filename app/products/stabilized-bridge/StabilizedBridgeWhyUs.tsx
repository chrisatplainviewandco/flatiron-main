import Image from "next/image";
import { Check } from "lucide-react";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function StabilizedBridgeWhyUs() {
  const benefits = [
    {
      title: 'The "Wholetail" Strategy:',
      description:
        "You want to buy a property, do a light cleanup (paint/carpet), and sell it in 6 months. A Bridge loan gives you the capital without the heavy fees of a construction loan.",
    },
    {
      title: 'The "Seasoning" Play:',
      description:
        "You bought a property with cash but now want your cash back. Banks make you wait 6 months. We will refinance you immediately so you can buy your next deal.",
    },
    {
      title: 'The "Quick Close":',
      description:
        "A seller needs to close in 10 days. Banks can't do it. We can. Secure the property with our Bridge loan, then refinance into a cheaper 30-year loan at your leisure.",
    },
  ];

  return (
    <Section paddingY="lg">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div>
            <AccentPill eyebrow="Why Us" />

            {/* Headline */}
            <h2 className="text-heading-xl font-medium text-neutral-black mb-6">
              Why choose a{" "}
              <span className="text-primary-blue decoration-primary-blue">
                Bridge Loan?
              </span>
            </h2>

            {/* Body */}
            <p className="text-body-md text-neutral-gray-700 leading-relaxed mb-8">
              Sometimes a 30-year loan takes too long, and a Fix & Flip loan is
              too expensive. The Stabilized Bridge is the perfect middle ground.
            </p>

            {/* Checklist */}
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary-blue mt-0.5 shrink-0" />
                  <p className="text-body-md text-neutral-gray-700 leading-normal tracking-[-0.02em]">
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
                src="/images/stabilized-bridge-why-us.png"
                alt="Professional filling out application form in meeting"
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
