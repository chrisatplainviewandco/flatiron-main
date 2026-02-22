"use client";

import { useState } from "react";
import AccentPill from "@/app/components/AccentPill";
import Button from "@/app/components/shared/Button";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import { Minus, Plus } from "lucide-react";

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
    question: "What is the loan process?",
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
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section paddingY="lg">
      <Container>
        <AccentPill eyebrow="FREQUENTLY ASKED QUESTIONS" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left Column - Header & CTA */}
          <div>
            {/* Headline */}
            <h2 className="text-display-md text-neutral-black mb-6">
              We&apos;ve <span className="text-primary-blue">got answers</span>.
            </h2>

            {/* Description */}
            <p className="text-base text-neutral-gray-700 leading-relaxed mb-8">
              Read about some of our most frequent questions. If you can&apos;t find the
              answer you&apos;re looking for here, feel free to send us a message or a mail.
            </p>

            {/* CTA Button */}
            <Button variant="primary" size="md" href="#get-quote">
              BOOK A CALL
            </Button>
          </div>

          {/* Right Column - FAQ Cards */}
          <div className="space-y-4">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-sm border border-overlay-light"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className={`w-full flex justify-between gap-4 text-left ${isOpen ? "items-start" : "items-center"}`}
                  >
                    <div className="flex-1 min-w-0">
                      <h3 className={`text-heading-sm text-neutral-black leading-tight ${isOpen ? "mb-3" : ""}`}>
                        {item.question}
                      </h3>
                      {isOpen && (
                        <p className="text-body-md text-neutral-gray-700 leading-normal tracking-[-0.02em]">
                          {item.answer}
                        </p>
                      )}
                    </div>
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-neutral-gray-600 shrink-0 mt-1" />
                    ) : (
                      <Plus className="w-5 h-5 text-neutral-gray-600 shrink-0" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
