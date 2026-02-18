import Image from "next/image";
import AccentPill from "@/app/components/AccentPill";
import Section from "@/app/components/shared/Section";
import Container from "@/app/components/shared/Container";
import CTALink from "@/app/components/shared/CTALink";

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
    <Section paddingY="none" className="py-12 lg:py-24">
      <Container>
        {/* Header */}
        <AccentPill eyebrow="Case Studies" />

        <h2 className="text-display-lg mb-8">
          <span className="font-medium  text-primary-blue">Real results</span>{" "}
          for the{" "}
          <span className="font-medium  text-primary-blue">real world</span>.
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="rounded-xl overflow-hidden hover:shadow-md transition-shadow flex flex-col"
            >
              {/* Image */}
              <div className="relative w-full aspect-[12/5]">
                <Image
                  src={study.image}
                  alt={study.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4 lg:p-8 bg-card-bg border-r border-b border-l border-overlay-light rounded-b-xl flex-1 flex flex-col">
                <h3 className="text-display-sm font-medium text-neutral-black mb-6">
                  {study.title}
                </h3>

                {/* Challenge/Result Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4 mb-6">
                  <div>
                    <p className="text-sm font-medium text-neutral-gray-700 tracking-normal leading-[150%] mb-2">
                      Challenge
                    </p>
                    <p className="text-base font-normal text-neutral-gray-700 leading-[150%] tracking-[-0.02em]">
                      {study.challenge}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-neutral-gray-700 tracking-normal leading-[150%] mb-2">
                      Result
                    </p>
                    <p className="text-base font-normal text-neutral-gray-700 leading-[150%] tracking-[-0.02em]">
                      {study.result}
                    </p>
                  </div>
                </div>

                {/* Learn More Link */}
                <div className="mt-auto">
                  <CTALink href="#">Learn more</CTALink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
