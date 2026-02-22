import Image from "next/image";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

export default function RentalLoansLoanDetails() {
  const loanStats = [
    {
      label: "LOAN SIZE",
      value: "$500k–$10M+",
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

  return (
    <Section paddingY="lg">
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
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary-blue mb-1">
                    {stat.label}
                  </p>
                  <p className="text-heading-lg font-medium text-neutral-black">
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
              src="/images/rental-loans-by-the-numbers.png"
              alt="Modern residential complex with pool and landscaping"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
