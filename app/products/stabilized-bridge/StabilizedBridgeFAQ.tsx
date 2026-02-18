import AccentPill from "@/app/components/AccentPill";
import Button from "@/app/components/shared/Button";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import { Minus } from "lucide-react";

const faqItems = [
  {
    question: "When Can I Get a Quote?",
    answer:
      "Provide some basic information about your project, and we will contact you promptly.",
  },
  {
    question: "How do I pre-qualify?",
    answer:
      "For qualified applicants, we can issue pre-authorization and a rate lock on the same day.",
  },
  {
    question: "What Is the Loan Process?",
    answer:
      "Submit all requested information and we can address appraisal and title concerns.",
  },
  {
    question: "How soon can you fund the project?",
    answer:
      "With a clear title and appraisal, we can schedule closing as soon as 5 business days*.",
  },
];

export default function StabilizedBridgeFAQ() {
  return (
    <Section paddingY="none" className="py-12 lg:py-24">
      <Container>
        <AccentPill eyebrow="FREQUENTLY ASKED QUESTIONS" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left Column - Header & CTA */}
          <div>
            {/* Headline */}
            <h2 className="text-display-lg text-neutral-black mb-6">
              We&apos;ve got answers.
            </h2>

            {/* Description */}
            <p className="text-body-md text-neutral-gray-700 leading-relaxed mb-8">
              Read about some of our most frequent questions. If you can&apos;t
              find the answer you&apos;re looking for here, feel free to send us
              a message or a mail.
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
                className="bg-white rounded-2xl p-6 border border-overlay-light"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-body-md font-medium text-neutral-black mb-3 leading-tight">
                      {item.question}
                    </h3>
                    <p className="text-xs font-normal leading-normal text-neutral-gray-700 [font-family:var(--font-hero-subtitle)]">
                      {item.answer}
                    </p>
                  </div>
                  <Minus className="w-6 h-6 text-neutral-gray-600 shrink-0 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
