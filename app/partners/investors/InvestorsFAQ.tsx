"use client";

import { useState } from "react";
import AccentPill from "@/app/components/AccentPill";
import Button from "@/app/components/shared/Button";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import { Minus, Plus } from "lucide-react";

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
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
