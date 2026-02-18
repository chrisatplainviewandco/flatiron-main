import Image from "next/image";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import Button from "@/app/components/shared/Button";

export default function RentalLoansLoanDetails() {
  const loanStats = [
    {
      label: "LOAN SIZE",
      value: "$100k–$3M+",
      subtext: "12 month-to 30 year fixed rates",
    },
    {
      label: "LTV (PURCHASE)",
      value: "Up to 80% purchase",
    },
    {
      label: "LTV (REFINANCE)",
      value: "Up to 75% cash out",
    },
    {
      label: "RATE STRUCTURE",
      value: "30-year fixed",
    },
  ];

  const idealFor = [
    "Short-Term Rentals (Airbnb/VRBO)",
    "Long-Term Holds (1-4 Units)",
    "BRRRR Strategy Exits",
    "Portfolio Consolidation",
  ];

  return (
    <Section paddingY="none" className="py-12 lg:py-24">
      <Container>
        {/* Content Grid - Stats/Header and Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-end">
          {/* Left Column - Header + Loan Stats */}
          <div>
            {/* Header Section - constrained to left column */}
            <div className="mb-12">
              <AccentPill eyebrow="By The Numbers" />

              {/* Headline */}
              <h2 className="text-heading-xl font-medium text-neutral-black">
                Simply qualify and{" "}
                <span className="text-primary-blue">
                  get moving immediately.
                </span>
              </h2>
            </div>

            {/* Loan Stats */}
            <div className="space-y-6">
              {loanStats.map((stat, index) => (
                <div
                  key={index}
                  className="border-l-4 border-primary-blue pl-4"
                >
                  <p className="text-sm font-medium leading-normal text-primary-blue mb-1">
                    {stat.label}
                  </p>
                  <p className="text-display-lg font-medium text-neutral-black leading-[120%] tracking-[-0.02em]">
                    {stat.value}
                  </p>
                  {stat.subtext && (
                    <p className="text-sm text-neutral-gray-700 mt-1">
                      {stat.subtext}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-md">
            <Image
              src="/images/property-1.jpg"
              alt="Luxury estate property"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Ideal For - Centered Full Width */}
        <div className="mt-8 text-center">
          <p className="text-lg font-normal text-neutral-black leading-[1.5] tracking-[-0.02em] mb-4">
            Ideal for
          </p>
          <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-30 mt-6">
            {idealFor.map((item, index) => (
              <p
                key={index}
                className="text-lg font-normal text-neutral-black leading-[1.5] tracking-[-0.02em]"
              >
                {item}
              </p>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <Button
          variant="ghost"
          size="md"
          className="mt-8 uppercase border border-neutral-black"
        >
          Check Rate Sheet
        </Button>
      </Container>
    </Section>
  );
}
