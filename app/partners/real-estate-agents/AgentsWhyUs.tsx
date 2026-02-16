import Image from "next/image";
import { Check } from "lucide-react";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function AgentsWhyUs() {
  const benefits = [
    {
      title: 'The "Self-Employed" Buyer:',
      description:
        "Your client has cash but writes everything off on their taxes? Banks say no. We say yes because we lend on the asset, not the tax return.",
    },
    {
      title: 'The "Need for Speed":',
      description:
        "Seller demands a 10-day close? A conventional mortgage takes 45 days. We close in 5, making your client\u2019s offer as strong as an all-cash bid.",
    },
    {
      title: 'The "Fixer-Upper":',
      description:
        "Property won\u2019t pass a conventional inspection? We lend on distressed assets that need renovation.",
    },
  ];

  return (
    <Section paddingY="lg">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div>
            <AccentPill eyebrow="WHY AGENTS LOVE US" />

            <h2 className="text-display-md text-neutral-black mb-4">
              <span className="text-primary-blue">Stop losing deals</span> to
              &quot;Cash&quot; buyers.
            </h2>

            <p className="text-base text-neutral-gray-700 leading-relaxed mb-8">
              You&apos;ve done the work. You found the property. You found the
              buyer. Don&apos;t let a slow bank kill your commission.
            </p>

            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary-blue mt-0.5 shrink-0" />
                  <p className="text-base text-neutral-gray-700 leading-normal tracking-[-0.02em]">
                    <span className="text-neutral-black">
                      {benefit.title}
                    </span>{" "}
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
