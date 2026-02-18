"use client";

import Section from "./shared/Section";
import Container from "./shared/Container";
import AccentPill from "./AccentPill";

export default function CEOQuoteSection() {
  return (
    <Section paddingY="lg">
      <Container>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
          {/* Left - CEO Photo */}
          <div className="flex-1">
            <img
              src="/images/home-robert.png"
              alt="Robert J. Talas, Co-founder & CEO"
              className="w-full rounded-xl object-cover"
            />
          </div>

          {/* Right - Quote Content */}
          <div className="w-full lg:w-[575px] lg:shrink-0">
            <AccentPill eyebrow="FROM OUR FOUNDER" />

            <blockquote className="text-heading-lg mb-8">
              &quot;Our mission has always been simple: give investors and
              builders the{" "}
              <span className="text-primary-blue">speed and certainty</span>{" "}
              they need to capitalize on every opportunity. When you move fast,
              you win more.{" "}
              <span className="text-primary-blue">We make fast possible</span>
              .&quot;
            </blockquote>

            <div>
              <p className="text-body-lg tracking-[-0.02em] text-neutral-gray-900">
                Robert J. Talas
              </p>
              <p className="text-body-xs text-neutral-gray-700">
                Co-founder & CEO
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
