import AccentPill from "@/app/components/AccentPill";
import Button from "@/app/components/shared/Button";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import { Minus } from "lucide-react";

const faqItems = [
  {
    question: "How fast can I get a quote?",
    answer:
      "Provide some basic information about your project, and we will contact you promptly.",
  },
  {
    question: "How do I pre-qualify?",
    answer:
      "For qualified applicants, we can issue pre-authorization and a rate lock on the same day.",
  },
  {
    question: "What is the Loan Process?",
    answer:
      "Submit all requested information and we can address appraisal and title concerns.",
  },
  {
    question: "How soon can you fund the project?",
    answer:
      "With a clear title and appraisal, we can schedule closing as soon as 5 business days*.",
  },
];

export default function FixFlipsFAQ() {
  return (
    <Section paddingY="lg">
      <Container>
        <AccentPill eyebrow="FREQUENTLY ASKED QUESTIONS" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left Column - Header & CTA */}
          <div>
            {/* Headline */}
            <h2 className="text-display-md text-neutral-black mb-6">
              We&apos;ve got answers.
            </h2>

            {/* Description */}
            <p className="text-body-md text-neutral-gray-700 leading-relaxed mb-8">
              Have questions about our Fix & Flip loans? We&apos;re here to help you
              understand the process and get you started quickly.
            </p>

            {/* CTA Button */}
            <Button variant="primary" size="md">
              BOOK A CALL
            </Button>
          </div>

          {/* Right Column - FAQ Cards */}
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border border-overlay-light"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-body-lg font-medium text-neutral-black mb-3 leading-tight">
                      {item.question}
                    </h3>
                    <p className="text-body-md text-neutral-gray-700 leading-normal tracking-[-0.02em]">
                      {item.answer}
                    </p>
                  </div>
                  <Minus className="w-5 h-5 text-neutral-gray-600 shrink-0 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
