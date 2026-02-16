import AccentPill from "@/app/components/AccentPill";
import Button from "@/app/components/shared/Button";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import { Minus } from "lucide-react";

const faqItems = [
  {
    question: "How soon can I receive my quote?",
    answer:
      "All you need to do is give us a few minutes and we\u2019ll get back to you with a quote for your loan.",
  },
  {
    question: "What is the pre-qualification process like?",
    answer:
      "If your project meets our requirements, you will receive your pre-authorization with a rate lock on the same day.",
  },
  {
    question: "How does the loan process work?",
    answer:
      "We will process the title and appraisal requirements with the information you provide us.",
  },
  {
    question: "How soon will I be able to close?",
    answer:
      "Once all of the specific requirements are met, we can close within *five business days of appraisal and clear title.",
  },
];

export default function InvestorsFAQ() {
  return (
    <Section paddingY="lg">
      <Container>
        <AccentPill eyebrow="FREQUENTLY ASKED QUESTIONS" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left Column - Header & CTA */}
          <div>
            <h2 className="text-display-md text-neutral-black mb-6">
              We&apos;ve <span className="text-primary-blue">got answers</span>.
            </h2>

            <p className="text-base text-neutral-gray-700 leading-relaxed mb-8">
              Read about some of our most frequent questions. If you can&apos;t find the
              answer you&apos;re looking for here, feel free to send us a message or a mail.
            </p>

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
                  <Minus className="w-5 h-5 text-neutral-gray-700 shrink-0 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
