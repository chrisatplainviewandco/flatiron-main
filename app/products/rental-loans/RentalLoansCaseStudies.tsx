import Image from "next/image";
import { ChevronRight } from "lucide-react";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

const caseStudies = [
  {
    image: "/images/case-study-brooklyn-rowhome.jpg",
    title: "Nashville, TN (Airbnb Portfolio)",
    scenario:
      "Investor wanted to move 5 short-term rentals away from a local bank that was calling the notes.",
    result: "$2.4M Portfolio Loan closed in 14 days.",
  },
  {
    image: "/images/case-study-brooklyn-modern.jpg",
    title: "Orlando, FL (Single Family Purchase)",
    scenario:
      "Borrower is self-employed and couldn't show sufficient net income on tax returns.",
    result: "Qualified 100% on property cash flow. 80% LTV.",
  },
];

export default function RentalLoansCaseStudies() {
  return (
    <Section paddingY="none" className="py-12 lg:py-24">
      <Container>
        {/* Header */}
        <AccentPill eyebrow="Case Studies" />

        <h2 className="text-display-lg mb-8">
          <span className="text-neutral-gray-900">Recently </span>
          <span className="text-primary-blue">stabilized.</span>
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="rounded-xl overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Image */}
              <div className="relative w-full aspect-[16/9]">
                <Image
                  src={study.image}
                  alt={study.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4 lg:p-8 bg-card-bg border-r border-b border-l border-overlay-light rounded-b-xl">
                <h3 className="text-display-sm font-medium text-neutral-black mb-6">
                  {study.title}
                </h3>

                {/* Scenario/Result Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8 mb-6">
                  <div>
                    <p className="text-sm font-mediumtext-neutral-gray-700 tracking-normal leading-[150%]mb-2">
                      Scenario
                    </p>
                    <p className="text-base font-normal text-neutral-gray-700 leading-[150%] tracking-[-0.02em]">
                      {study.scenario}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-mediumtext-neutral-gray-700 tracking-normal leading-[150%]mb-2">
                      Result
                    </p>
                    <p className="text-base font-normal text-neutral-gray-700 leading-[150%] tracking-[-0.02em]">
                      {study.result}
                    </p>
                  </div>
                </div>

                {/* Learn More Link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-primary-blue text-base font-semibold hover:underline"
                >
                  Learn more
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
