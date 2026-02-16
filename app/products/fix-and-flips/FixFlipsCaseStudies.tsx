import Image from "next/image";
import { ChevronRight } from "lucide-react";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";

const caseStudies = [
  {
    image: "/images/case-study-brooklyn-rowhome.jpg",
    title: "Brooklyn, NY (Rowhome Flip)",
    challenge: "Seller demanded 7-day close.",
    result: "Funded in 6 Days.",
  },
  {
    image: "/images/case-study-brooklyn-modern.jpg",
    title: "Brooklyn, NY (Rowhome Flip)",
    challenge: "Seller demanded 7-day close.",
    result: "Funded in 6 Days.",
  },
];

export default function FixFlipsCaseStudies() {
  return (
    <Section paddingY="lg">
      <Container>
        {/* Header */}
        <AccentPill eyebrow="Case Studies" />

        <h2 className="text-display-md text-neutral-black mb-8">
          <span className="font-medium text-primary-blue">Real results</span> for
          the <span className="font-medium text-primary-blue">real world</span>.
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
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
              <div className="p-4 lg:p-8">
                <h3 className="text-display-sm font-medium text-neutral-black mb-6">
                  {study.title}
                </h3>

                {/* Challenge/Result Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8 mb-6">
                  <div>
                    <p className="text-sm font-medium uppercase text-neutral-gray-600 tracking-normal leading-[150%] mb-2">
                      Challenge
                    </p>
                    <p className="text-body-md font-normal text-neutral-gray-700 leading-[150%] tracking-[-0.02em]">
                      {study.challenge}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium uppercase text-neutral-gray-600 tracking-normal leading-[150%] mb-2">
                      Result
                    </p>
                    <p className="text-body-md font-normal text-neutral-gray-700 leading-[150%] tracking-[-0.02em]">
                      {study.result}
                    </p>
                  </div>
                </div>

                {/* Learn More Link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-primary-blue text-body-md font-medium hover:underline"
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
