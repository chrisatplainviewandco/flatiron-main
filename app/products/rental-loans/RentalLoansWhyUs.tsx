import Image from "next/image";
import { Check } from "lucide-react";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function RentalLoansWhyUs() {
  const benefits = [
    "Does the rent cover the mortgage? If yes, you likely qualify.",
    "Empty property? No problem. We can use projected market rents.",
    "Portfolio Loans: Refinance 5, 10, or 20 properties into one loan with one monthly payment.",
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
              We lend on{" "}
              <span className="text-primary-blue">
                the asset, not your paycheck.
              </span>
            </h2>

            {/* Body */}
            <p className="text-body-md text-neutral-gray-700 leading-relaxed mb-8">
              Traditional banks want your life history. We just want to know if
              the property makes money. We use the DSCR (Debt Service Coverage
              Ratio) method.
            </p>

            {/* Checklist - Plain text items, no bold title prefix */}
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-primary-blue mt-0.5 shrink-0" />
                  <p className="text-base font-normal leading-normal tracking-[-0.02em] text-neutral-gray-700">
                    {benefit}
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
                alt="Aerial view of house under construction"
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
