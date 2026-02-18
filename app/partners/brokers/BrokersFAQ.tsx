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

export default function BrokersFAQ() {
  return (
    <Section paddingY="lg">
      <Container>
        <AccentPill eyebrow="FREQUENTLY ASKED QUESTIONS" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left Column - Header & CTA */}
          <div>
            {/* Headline */}
            <h2 className="text-display-lg text-neutral-black mb-6">
              We&apos;ve <span className="text-primary-blue">got answers</span>.
            </h2>

            {/* Description */}
            <p className="text-body-md text-neutral-gray-700 leading-relaxed mb-8">
              Read about some of our most frequent questions. If you can&apos;t find the
              answer you&apos;re looking for here, feel free to send us a message or a mail.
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
                className="bg-white rounded-2xl p-6 border border-overlay-light flex flex-col gap-2"
              >
                <div className="flex items-center gap-2">
                  <h3 className="text-body-md font-medium text-neutral-black flex-1">
                    {item.question}
                  </h3>
                  <Minus className="w-6 h-6 text-neutral-gray-700 shrink-0" strokeWidth={1} />
                </div>
                <p className="text-faq-answer">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
