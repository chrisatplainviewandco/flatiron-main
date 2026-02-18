import Image from "next/image";
import { Check } from "lucide-react";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function AgentsWhyUs() {
  const benefits = [
    "Your client has cash but writes everything off on their taxes? Banks say no. We say yes because we lend on the asset, not the tax return.",
    "Seller demands a 10-day close? A conventional mortgage takes 45 days. We close in 5, making your client\u2019s offer as strong as an all-cash bid.",
    "Property won\u2019t pass a conventional inspection? We lend on distressed assets that need renovation.",
  ];

  return (
    <Section paddingY="none" className="lg:pb-24 lg:pt-8">
      <Container>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-stretch">
          {/* Left Column - Text */}
          <div className="flex-1 flex flex-col gap-4">
            <h2 className="text-display-md text-primary-blue">
              Stop losing deals to &quot;Cash&quot; buyers.
            </h2>

            <p className="text-body-md text-neutral-gray-700">
              You&apos;ve done the work. You found the property. You found the
              buyer. Don&apos;t let a slow bank kill your commission.
            </p>

            <ul className="flex flex-col gap-4 mt-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check className="w-6 h-6 text-primary-blue shrink-0" strokeWidth={2} />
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
                src="/images/agents-why-us-luxury-home.png"
                alt="Modern luxury home with pool"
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
