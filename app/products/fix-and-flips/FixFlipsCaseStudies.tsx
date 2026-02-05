import Image from "next/image";
import { ChevronRight } from "lucide-react";
import AccentPill from "@/app/components/AccentPill";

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
    <section className="w-full py-20">
      <div className="max-w-container-max mx-auto px-20">
        {/* Header */}
        <AccentPill eyebrow="Case Studies" />

        <h2 className="text-[48px] font-medium text-black leading-[1.2] tracking-[-0.02em] mb-8">
          <span className="font-semibold text-[#0066FF]">Real results</span> for
          the <span className="font-semibold text-[#0066FF]">real world</span>.
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 gap-8">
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
              <div className="p-8">
                <h3 className="text-[22px] font-medium text-black mb-6">
                  {study.title}
                </h3>

                {/* Challenge/Result Grid */}
                <div className="grid grid-cols-2 gap-8 mb-6">
                  <div>
                    <p className="text-sm font-medium uppercase text-[#707070] tracking-normal leading-[150%] mb-2">
                      Challenge
                    </p>
                    <p className="text-base font-normal text-black leading-[150%] tracking-[-0.02em]">
                      {study.challenge}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium uppercase text-[#707070] tracking-normal leading-[150%] mb-2">
                      Result
                    </p>
                    <p className="text-base font-normal text-black leading-[150%] tracking-[-0.02em]">
                      {study.result}
                    </p>
                  </div>
                </div>

                {/* Learn More Link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-[#0066FF] text-base font-medium hover:underline"
                >
                  Learn more
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
